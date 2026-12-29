export const id = 128;
export const ids = [128];
export const modules = {
  10500: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(1510),
      Tk = Ck(2019),
      wk = Ck(1876),
      ik = Ck(2007),
      Gk = Ck(8788),
      Vk = Ck(1414),
      Yk = Ck(8040),
      dk = Ck(1402);

    function uk(kk) {
      let {
        close: ek,
        mode: Ck
      } = kk;
      const {
        t: uk,
        selectedLanguage: Kk
      } = (0, Sk.D)(), {
        userContext: Qk
      } = (0, Vk.b)(), [Jk, Pk] = (0, Xk.useState)(null), [xk, ck] = (0, Xk.useState)(0), [Ak, yk] = (0, Xk.useState)(null), [Uk, Rk] = (0, Xk.useState)(!1), [lk, pk] = (0, Xk.useState)(null), nk = "ok" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) ? Jk.agreement.version : null, fk = null !== nk && nk === Ak, Zk = "read" !== Ck.kind || null !== nk && nk !== Ck.accepted.version ? null : Ck.accepted, ak = (0, Xk.useCallback)((() => {
        yk(nk)
      }), [nk]), qk = () => {
        ck((kk => kk + 1))
      }, bk = "refused" === (null === lk || void 0 === lk ? void 0 : lk.kind) ? "ok" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) && (Jk.agreement.version === lk.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : lk && "creatorMonetise:acceptFailed";
      (0, Xk.useEffect)((() => {
        let kk = !0;
        return Pk(null), Yk.e.load(Qk).then((ek => {
          kk && Pk(ek)
        })).catch((() => {
          kk && Pk({
            outcome: "failed"
          })
        })), () => {
          kk = !1
        }
      }), [Qk, xk]);
      return (0, dk.jsxs)(wk.j, {
        close: ek,
        className: "CreatorAgreementPopup",
        title: "creatorMonetise:agreementTitle",
        padStartsOn: "content",
        subtitle: Zk ? "creatorMonetise:agreementAcceptedOn" : void 0,
        textOpts: Zk ? {
          subtitle: {
            date: (0, Sk.g)(Kk.code, "creatorMonetise:agreementAcceptedOn", Zk.acceptedAt, {
              dateStyle: "medium"
            })
          }
        } : void 0,
        exitButton: null !== Zk,
        confirm: Zk ? void 0 : {
          text: fk ? "creatorMonetise:agreementAccept" : "creatorMonetise:agreementScrollToAccept",
          disabled: !fk || Uk,
          loading: Uk,
          onClick: () => {
            "ok" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) && (Rk(!0), pk(null), (0, Yk.d)(Qk, Jk.agreement.version).then((kk => {
              if ("accepted" === kk.outcome) {
                var Xk;
                if ("accept" === Ck.kind) null === (Xk = Ck.onAccepted) || void 0 === Xk || Xk.call(Ck);
                ek()
              } else "refused" === kk.outcome ? (pk({
                kind: "refused",
                version: Jk.agreement.version
              }), Rk(!1), qk()) : (pk({
                kind: "failed"
              }), Rk(!1));
              "failed" !== kk.outcome && Yk.i.answered(Qk, kk.status)
            })).catch((kk => {
              console.error("Failed to accept the creator agreement", kk), pk({
                kind: "failed"
              }), Rk(!1)
            })))
          }
        },
        cancel: Zk ? void 0 : {
          text: "general:cancel",
          onClick: ek
        },
        footer: bk && (0, dk.jsx)("div", {
          className: "CreatorAgreementError",
          children: uk(bk)
        }),
        children: ["ok" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) && (0, dk.jsx)(Gk.c, {
          className: "CreatorAgreementText",
          padDefaultFocus: !0,
          onScrolledToEnd: ak,
          children: Jk.agreement.sections.map((kk => {
            let {
              title: ek,
              paragraphs: Ck
            } = kk;
            return (0, dk.jsxs)("section", {
              children: [(0, dk.jsx)("h3", {
                children: ek
              }), Ck.map(((kk, ek) => (0, dk.jsx)("p", {
                children: kk
              }, ek)))]
            }, ek)
          }))
        }), "ok" !== (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) && (0, dk.jsxs)("div", {
          className: "CreatorAgreementText CreatorAgreementTextPending",
          children: [null === Jk && (0, dk.jsx)(Tk.b, {}), "refused" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) && uk("creatorMonetise:acceptRefused"), "failed" === (null === Jk || void 0 === Jk ? void 0 : Jk.outcome) && (0, dk.jsxs)(dk.Fragment, {
            children: [uk("creatorMonetise:agreementFailed"), (0, dk.jsx)(ik.d, {
              padDefaultFocus: !0,
              onClick: qk,
              children: uk("general:tryAgain")
            })]
          })]
        })]
      })
    }
  },
  10505: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik
    });
    Ck(10460);
    var Xk = Ck(1510),
      Sk = Ck(10513),
      Tk = Ck(1402);

    function wk(kk, ek, Ck) {
      return "deletionPending" === Ck.reason ? kk("creatorMonetise:heldDeletionPending") : null === Ck.until ? kk("creatorMonetise:heldBanned") : kk("creatorMonetise:heldBannedUntil", {
        date: (0, Xk.g)(ek, "creatorMonetise:heldBannedUntil", Ck.until, {
          dateStyle: "medium"
        })
      })
    }

    function ik(kk) {
      let {
        status: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: ik
      } = (0, Xk.D)();
      return null === ek.revokedAt && null !== ek.hold ? (0, Tk.jsx)("div", {
        className: "StudioPageMessage",
        children: wk(Ck, ik.code, ek.hold)
      }) : (null === ek.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", ek.dbId), (0, Tk.jsx)("div", {
        className: "StudioPageMessage",
        children: (0, Tk.jsx)(Sk.d, {
          translationKey: "creatorMonetise:revokedLine"
        })
      }))
    }
  },
  10760: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(10545),
      Tk = Ck(1917),
      wk = Ck(2952),
      ik = Ck(1402);
    const Gk = (0, Xk.memo)((function(kk) {
      var ek;
      let {
        name: Ck,
        assets: Gk
      } = kk;
      const Vk = (0, Sk.l)(Ck),
        Yk = Vk ? null : null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.getItemIconUrl(Ck)) && void 0 !== ek ? ek : null,
        dk = (0, Sk.i)(Ck),
        [uk, Kk] = (0, Xk.useState)(null),
        Qk = null !== Yk && Yk !== uk ? Yk : null,
        Jk = () => {
          console.warn(`Creator product icon: could not load ${Ck}'s texture`), Kk(Qk)
        };
      return (0, ik.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [Vk && (0, ik.jsx)(Tk.c, {
          name: Ck
        }), null !== Qk && null !== dk && (0, ik.jsx)(wk.b, {
          url: Qk,
          colour: `rgb(${dk.join(", ")})`,
          alt: "",
          onError: Jk
        }), null !== Qk && null === dk && (0, ik.jsx)("img", {
          src: Qk,
          alt: "",
          loading: "lazy",
          onError: Jk
        })]
      })
    }))
  },
  10746: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      e: () => wk
    });
    var Xk = Ck(4702),
      Sk = Ck(1402);

    function Tk(kk) {
      let {
        kind: ek
      } = kk;
      return "product" === ek ? (0, Sk.jsx)(Xk.f, {}) : (0, Sk.jsx)(Xk.d, {})
    }

    function wk(kk) {
      let {
        kind: ek,
        price: Ck
      } = kk;
      return (0, Sk.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, Sk.jsx)(Tk, {
          kind: ek
        }), Ck.toLocaleString()]
      })
    }
  },
  10737: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => vk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(10532),
      ik = Ck(1510),
      Gk = Ck(1917),
      Vk = Ck(1579),
      Yk = Ck(2007),
      dk = Ck(1414),
      uk = Ck(156),
      Kk = Ck(2043),
      Qk = Ck(2019),
      Jk = Ck(1876),
      Pk = Ck(6177),
      xk = Ck(8788),
      ck = Ck(10286),
      Ak = Ck(10746),
      yk = Ck(10522),
      Uk = Ck(10749),
      Rk = Ck(1402);

    function lk(kk, ek) {
      const Ck = Math.floor((Date.now() - ek) / uk.f);
      return Ck < 1 ? kk("creatorMonetise:memberJoinedToday") : kk(1 === Ck ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
        count: Ck
      })
    }
    const pk = (0, Tk.memo)((function(kk) {
      let {
        member: ek,
        isOwn: Ck
      } = kk;
      const {
        t: Xk
      } = (0, ik.D)(), {
        memberSince: Sk,
        cores: Tk,
        renews: wk
      } = ek;
      return (0, Rk.jsxs)(Vk.e, {
        level: 2,
        surface: "card",
        className: "CreatorMemberLine",
        children: [(0, Rk.jsxs)("span", {
          className: "CreatorMemberLineText",
          children: [(0, Rk.jsx)("span", {
            className: "CreatorMemberLineName",
            children: (0, Uk.b)(Xk, ek.name, ek.isCreator, Ck)
          }), (0, Rk.jsxs)("span", {
            className: "CreatorMemberLineRun",
            children: [(0, Rk.jsx)("span", {
              children: lk(Xk, Sk)
            }), (0, Rk.jsx)(Ak.e, {
              kind: "membership",
              price: Tk
            })]
          })]
        }), null !== wk && (0, Rk.jsx)("span", {
          className: wk ? "CreatorMemberLineRenews" : "CreatorMemberLineNotRenewing",
          children: Xk(wk ? "creatorMonetise:memberRenews" : "creatorMonetise:memberNotRenewing")
        })]
      })
    }));

    function nk(kk) {
      let {
        close: ek,
        membershipName: Ck,
        isOwn: Xk,
        firstLoad: Sk,
        load: wk
      } = kk;
      const {
        t: Gk
      } = (0, ik.D)(), [Vk, dk] = (0, Tk.useState)(0), uk = (0, ck.e)((() => 0 === Vk ? Sk : wk()), [Vk], !0, "Failed to load a membership's members"), Kk = "loaded" === uk.status && uk.data.length > 0 ? uk.data : null;
      return (0, Rk.jsxs)(Jk.j, {
        close: ek,
        className: "CreatorMembersPopup",
        title: "creatorMonetise:membersTitle",
        textOpts: {
          title: {
            name: Ck
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: [null !== Kk && (0, Rk.jsx)(xk.c, {
          className: "CreatorMembersList",
          padDefaultFocus: !0,
          children: (0, Rk.jsx)(Pk.b, {
            lazyLoadedClassName: "CreatorMemberLines",
            observerRoot: "CreatorMembersList",
            observerUpdateDeps: [Kk],
            children: Kk.map(((kk, ek) => (0, Rk.jsx)(pk, {
              member: kk,
              isOwn: Xk
            }, ek)))
          })
        }), null === Kk && (0, Rk.jsxs)("div", {
          className: "CreatorMembersList CreatorMembersListPending",
          children: ["loading" === uk.status && (0, Rk.jsx)(Qk.b, {}), "loaded" === uk.status && Gk("creatorMonetise:membersNone"), "error" === uk.status && (0, Rk.jsxs)(Rk.Fragment, {
            children: [Gk("creatorMonetise:membersFailed"), (0, Rk.jsx)(Yk.d, {
              padDefaultFocus: !0,
              onClick: () => {
                dk((kk => kk + 1))
              },
              children: Gk("general:tryAgain")
            })]
          })]
        })]
      })
    }

    function fk(kk) {
      var ek, Ck;
      let {
        product: Xk,
        label: Sk,
        isOwn: wk
      } = kk;
      const {
        userContext: ik
      } = (0, dk.b)(), [Gk, Vk] = (0, Tk.useState)(null), {
        schematicId: Yk,
        sku: uk
      } = Xk, Qk = (0, Tk.useCallback)((() => (0, yk.s)(ik, Yk, uk)), [ik, Yk, uk]), Jk = (0, Tk.useCallback)((() => {
        Vk(null)
      }), []);
      return (0, Rk.jsxs)(Rk.Fragment, {
        children: [(0, Rk.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Kk.getAnalyticsClickAttributes)({
            id: "studio_monetise.members",
            value: uk
          }),
          onClick: () => {
            const kk = Qk();
            kk.catch((() => {})), Vk(kk)
          },
          children: Sk
        }), null !== Gk && (0, Rk.jsx)(nk, {
          close: Jk,
          membershipName: null !== (ek = null === (Ck = Xk.live) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : uk,
          isOwn: wk,
          firstLoad: Gk,
          load: Qk
        })]
      })
    }
    var Zk = Ck(10751),
      ak = Ck(10760),
      qk = Ck(10766),
      bk = Ck(10774),
      rk = Ck(10754),
      Mk = Ck(10454);

    function jk(kk) {
      let {
        product: ek,
        write: Ck
      } = kk;
      const {
        t: Xk
      } = (0, ik.D)(), {
        userContext: Sk
      } = (0, dk.b)(), {
        busy: Tk,
        asking: wk,
        act: Vk,
        ask: uk
      } = Ck;
      return (0, Rk.jsxs)(Yk.V, {
        disabled: Tk || wk,
        padDestructive: !0,
        onClick: () => {
          uk((0, rk.h)(ek), (kk => {
            kk && Vk((0, rk.o)(Sk, ek))
          }))
        },
        children: [(0, Rk.jsx)(Gk.c, {
          name: "trash-can"
        }), Xk("general:delete")]
      })
    }

    function Lk(kk) {
      let {
        product: ek,
        draft: Ck,
        write: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ik.D)(), {
        userContext: Tk
      } = (0, dk.b)(), {
        busy: wk,
        asking: Vk,
        act: uk
      } = Xk;
      return (0, Rk.jsxs)(Yk._, {
        disabled: wk || Vk,
        onClick: () => {
          uk((0, rk.w)(Tk, ek, Ck))
        },
        children: [(0, Rk.jsx)(Gk.c, {
          name: "rotate-right"
        }), Sk("creatorMonetise:resubmit")]
      })
    }

    function zk(kk) {
      let {
        product: ek,
        write: Ck,
        onEdit: Xk
      } = kk;
      const {
        t: Tk
      } = (0, ik.D)(), Vk = (0, Mk.l)(), dk = "rejected" === ek.status ? ek.draft : null;
      return (0, Rk.jsxs)("div", {
        className: Sk()("CreatorProductRowOwner", {
          CreatorProductRowOwnerRejected: null !== dk
        }),
        children: [(0, wk.e)(ek) && (0, Rk.jsx)(jk, {
          product: ek,
          write: Ck
        }), null !== dk && (0, Rk.jsx)(Lk, {
          product: ek,
          draft: dk,
          write: Ck
        }), (0, Rk.jsxs)(Yk._, {
          disabled: Vk,
          onClick: () => {
            Xk(ek.sku)
          },
          children: [(0, Rk.jsx)(Gk.c, {
            name: "pen"
          }), Tk("general:edit")]
        })]
      })
    }
    var hk = Ck(10724);

    function Dk(kk) {
      var ek;
      let {
        listing: Ck,
        sku: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ik.D)();
      return (0, Rk.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, Rk.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : Xk
        }), null !== Ck && "" !== Ck.description && (0, Rk.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Ck.description
        }), (0, Rk.jsx)("div", {
          className: "CreatorProductRowSku",
          children: Sk("creatorMonetise:skuShort", {
            sku: Xk
          })
        })]
      })
    }

    function Ek(kk) {
      let {
        field: ek,
        kind: Ck,
        draft: Xk,
        assets: Sk
      } = kk;
      const {
        t: Tk
      } = (0, ik.D)();
      switch (ek) {
        case "name":
          return (0, Rk.jsx)(Rk.Fragment, {
            children: Xk.name
          });
        case "description":
          return (0, Rk.jsx)(Rk.Fragment, {
            children: "" === Xk.description ? Tk("creatorMonetise:devNoDescription") : Xk.description
          });
        case "icon":
          return (0, Rk.jsx)(ak.e, {
            name: Xk.icon,
            assets: Sk
          });
        case "price":
          return (0, Rk.jsx)(Ak.e, {
            kind: Ck,
            price: Xk.price
          })
      }
    }

    function sk(kk) {
      let {
        kind: ek,
        live: Ck,
        draft: Xk,
        assets: Sk
      } = kk;
      const {
        t: wk
      } = (0, ik.D)();
      return (0, Rk.jsx)("dl", {
        className: "CreatorProductDevChange",
        children: (0, hk.g)(Ck, Xk).map((kk => (0, Rk.jsxs)(Tk.Fragment, {
          children: [(0, Rk.jsx)("dt", {
            children: wk(`creatorMonetise:devNew_${kk}`)
          }), (0, Rk.jsx)("dd", {
            children: (0, Rk.jsx)(Ek, {
              field: kk,
              kind: ek,
              draft: Xk,
              assets: Sk
            })
          })]
        }, kk)))
      })
    }

    function Ik(kk) {
      let {
        product: ek,
        assets: Ck,
        write: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ik.D)(), {
        userContext: Tk
      } = (0, dk.b)(), {
        busy: Vk,
        asking: uk,
        act: Kk,
        ask: Qk
      } = Xk;
      return (0, wk.j)(ek) ? (0, Rk.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== ek.draft && null !== ek.live && (0, Rk.jsx)(sk, {
          kind: ek.kind,
          live: ek.live,
          draft: ek.draft,
          assets: Ck
        }), (0, Rk.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, Rk.jsxs)(Yk.i, {
            loading: Vk,
            disabled: uk,
            onClick: () => {
              Kk((0, rk.x)(Tk, ek, "approve"))
            },
            children: [(0, Rk.jsx)(Gk.c, {
              name: "check"
            }), Sk("creatorMonetise:approve")]
          }), (0, Rk.jsxs)(Yk.S, {
            disabled: Vk || uk,
            onClick: () => {
              Qk((0, rk.f)(ek), (kk => {
                null !== kk && Kk((0, rk.x)(Tk, ek, "reject", kk))
              }))
            },
            children: [(0, Rk.jsx)(Gk.c, {
              name: "xmark"
            }), Sk("creatorMonetise:reject")]
          })]
        })]
      }) : null
    }

    function tk(kk, ek, Ck, Xk) {
      return !ek || Xk || Ck && !kk.disabledByDeveloper ? Ck && (0, hk.e)(kk, !1) ? "owner" : null : "developer"
    }

    function Wk(kk) {
      let {
        product: ek,
        seller: Ck,
        write: Xk
      } = kk;
      const {
        userContext: Sk
      } = (0, dk.b)(), {
        busy: Tk,
        asking: wk,
        act: ik,
        ask: Gk
      } = Xk;
      return null === Ck ? null : (0, Rk.jsx)(Zk.d, {
        product: ek,
        disabled: Tk || wk,
        asDeveloper: "developer" === Ck,
        askStop: () => {
          Gk((0, rk.l)(ek), (kk => {
            kk && ik((0, rk.z)(Sk, ek, !1))
          }))
        },
        act: ik
      })
    }

    function Hk(kk) {
      let {
        product: ek,
        count: Ck,
        isOwn: Xk
      } = kk;
      const {
        t: Sk
      } = (0, ik.D)();
      if (null === ek.live) return null;
      if ("product" === ek.kind) return (0, Rk.jsx)(qk.e, {
        schematicId: ek.schematicId,
        sku: ek.sku,
        name: ek.live.name,
        count: Ck,
        isOwn: Xk
      });
      if (null === Ck) return null;
      const Tk = Sk(1 === Ck ? "creatorMonetise:rowMembers_one" : "creatorMonetise:rowMembers_other", {
        count: Ck
      });
      return 0 === Ck ? (0, Rk.jsx)("span", {
        className: "CreatorProductRowCount",
        children: Tk
      }) : (0, Rk.jsx)(fk, {
        product: ek,
        label: Tk,
        isOwn: Xk
      })
    }
    const vk = (0, Tk.memo)((function(kk) {
      var ek;
      let {
        product: Ck,
        count: Xk,
        assets: ik,
        isDeveloper: Gk,
        onEdit: Yk,
        onProduct: dk,
        onDeleted: uk,
        inReviewQueue: Kk = !1
      } = kk;
      const Qk = (0, Mk.l)(),
        Jk = function(kk, ek) {
          const [Ck, Xk] = (0, Tk.useState)(!1), [Sk, wk] = (0, Tk.useState)(!1);
          return {
            busy: Ck,
            asking: Sk,
            act: Ck => {
              Xk(!0), Ck.then((Ck => {
                if (Xk(!1), "deleted" in Ck) return void ek(Ck.deleted);
                const {
                  product: Sk,
                  problemKey: Tk
                } = Ck;
                null !== Sk && kk(Sk), null !== Tk && (0, rk.b)(Tk)
              }))
            },
            ask: (kk, ek) => {
              wk(!0), kk.then((kk => {
                wk(!1), ek(kk)
              }))
            }
          }
        }(dk, uk),
        Pk = void 0 !== Yk,
        xk = null !== (ek = Ck.live) && void 0 !== ek ? ek : Ck.draft;
      return (0, Rk.jsxs)(Vk.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: Sk()("CreatorProductRow", {
          CreatorProductRowReviewing: Gk && (0, wk.j)(Ck)
        }),
        children: [(0, Rk.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== xk && (0, Rk.jsx)(ak.e, {
            name: xk.icon,
            assets: ik
          }), (0, Rk.jsx)(Dk, {
            listing: xk,
            sku: Ck.sku
          }), (0, Rk.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [(0, Rk.jsx)(Hk, {
              product: Ck,
              count: Xk,
              isOwn: Pk
            }), null !== xk && (0, Rk.jsx)(Ak.e, {
              kind: Ck.kind,
              price: xk.price
            }), (0, Rk.jsx)(bk.b, {
              product: Ck,
              inReviewQueue: Kk
            }), (0, Rk.jsx)(Wk, {
              product: Ck,
              seller: tk(Ck, Gk, Pk, Kk),
              write: Jk
            })]
          }), void 0 !== Yk && (0, Rk.jsx)(zk, {
            product: Ck,
            write: Qk ? {
              ...Jk,
              busy: !0
            } : Jk,
            onEdit: Qk ? () => {} : Yk
          })]
        }), (0, Rk.jsx)(bk.e, {
          product: Ck
        }), Gk && (0, Rk.jsx)(Ik, {
          product: Ck,
          assets: ik,
          write: Jk
        })]
      })
    }))
  },
  10751: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk,
      g: () => Kk
    });
    var Xk = Ck(1510),
      Sk = Ck(1876),
      Tk = Ck(2007),
      wk = Ck(1414),
      ik = Ck(10754),
      Gk = Ck(10724),
      Vk = Ck(10454),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        product: ek,
        disabled: Ck,
        act: Sk
      } = kk;
      const {
        t: Gk
      } = (0, Xk.D)(), {
        userContext: dk
      } = (0, wk.b)(), uk = (0, Vk.l)();
      return (0, Yk.jsx)(Tk.d, {
        disabled: Ck || uk,
        onClick: uk ? void 0 : () => {
          Sk((0, ik.z)(dk, ek, !0))
        },
        children: Gk("creatorMonetise:sellAgain")
      })
    }

    function uk(kk) {
      let {
        product: ek,
        disabled: Ck,
        asDeveloper: Sk,
        askStop: Vk,
        act: uk
      } = kk;
      const {
        t: Kk
      } = (0, Xk.D)(), {
        userContext: Qk
      } = (0, wk.b)();
      return (0, Gk.s)(ek, Sk) ? (0, Yk.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === ek.status && (0, Yk.jsx)(Tk.V, {
          disabled: Ck,
          padDestructive: !0,
          onClick: Vk,
          children: Kk("creatorMonetise:stop")
        }), (0, Gk.e)(ek, Sk) && (0, Yk.jsx)(dk, {
          product: ek,
          disabled: Ck,
          act: uk
        }), Sk && (0, Gk.t)(ek) && (0, Yk.jsx)(Tk.V, {
          disabled: Ck,
          padDestructive: !0,
          onClick: () => {
            uk((0, ik.z)(Qk, ek, !1))
          },
          children: Kk("creatorMonetise:lockOffSale")
        })]
      }) : null
    }

    function Kk(kk) {
      let {
        product: ek,
        saving: Ck,
        answer: Xk,
        act: Tk,
        onKeep: Gk
      } = kk;
      const {
        userContext: Vk
      } = (0, wk.b)(), {
        confirmText: dk,
        cancelText: uk,
        ...Kk
      } = (0, ik.s)(ek, !1);
      return (0, Yk.jsx)(Sk.j, {
        close: Gk,
        disablePressBackgroundToClose: Ck,
        className: "CreatorProductEditorStop",
        ...Kk,
        confirm: {
          text: dk,
          loading: Ck,
          onClick: () => {
            Tk((0, ik.z)(Vk, ek, !1))
          }
        },
        cancel: {
          text: uk,
          disabled: Ck,
          onClick: Gk
        },
        footer: Xk
      })
    }
  },
  10766: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ak,
      e: () => Zk
    });
    Ck(10460);
    var Xk = Ck(62),
      Sk = Ck(2043),
      Tk = Ck(1510),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(10532),
      Vk = Ck(1917),
      Yk = Ck(2019),
      dk = Ck(1876),
      uk = Ck(4702),
      Kk = Ck(1579),
      Qk = Ck(2007),
      Jk = Ck(1414),
      Pk = Ck(10286),
      xk = Ck(10730),
      ck = Ck(10522),
      Ak = Ck(10768),
      yk = Ck(10749),
      Uk = Ck(1402);
    const Rk = (0, Xk.memo)((function(kk) {
      let {
        sale: {
          title: ek,
          purchase: Ck,
          priceSuperGems: Xk,
          undone: Sk
        },
        isOwn: wk
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Vk
      } = (0, Tk.D)(), Yk = (0, yk.b)(Gk, Ck.buyerName, Ck.byCreator, wk);
      return (0, Uk.jsxs)(Kk.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: "CreatorPayoutLine",
        children: [(0, Uk.jsxs)("span", {
          className: "CreatorPayoutLineText",
          children: [(0, Uk.jsx)("span", {
            className: "CreatorPayoutLineTitle",
            children: null !== ek && void 0 !== ek ? ek : Yk
          }), (0, Uk.jsxs)("span", {
            className: "CreatorPayoutLineWhere",
            children: [void 0 !== ek && (0, Uk.jsx)("span", {
              className: "CreatorPayoutLineWho",
              children: (0, Uk.jsx)("span", {
                className: "CreatorPayoutLineBuyer",
                children: Yk
              })
            }), (0, Uk.jsx)("span", {
              className: "CreatorPayoutLineWhen",
              children: (0, Ak.c)(Vk.code, Ck.at)
            })]
          })]
        }), (0, Uk.jsxs)("span", {
          className: ik()("CreatorPayoutLineCount", {
            CreatorPayoutLineCountLost: null !== Sk
          }),
          children: [(0, Uk.jsx)(uk.f, {}), Xk.toLocaleString(), null !== Sk && (0, Uk.jsx)("span", {
            className: "CreatorPayoutLineReason",
            children: Gk(`creatorPayout:reason_${Sk}`)
          })]
        })]
      })
    }));

    function lk(kk) {
      var ek;
      let {
        name: Ck,
        isOwn: Sk,
        getPage: wk,
        close: ik
      } = kk;
      const {
        t: uk
      } = (0, Tk.D)(), {
        isUserContextUpdating: Kk
      } = (0, Jk.b)(), [xk, ck] = (0, Xk.useState)(0), [Ak, yk] = (0, Pk.i)((async () => await wk(null)), [wk, xk], !Kk, "Failed to load a creator's sales"), [lk, pk] = (0, Xk.useState)(!1), [nk, fk] = (0, Xk.useState)(!1), Zk = "loaded" === Ak.status ? Ak.data : null, ak = null !== (ek = null === Zk || void 0 === Zk ? void 0 : Zk.before) && void 0 !== ek ? ek : null;
      return (0, Uk.jsx)(dk.j, {
        close: ik,
        className: "CreatorSkuSalesPopup",
        title: "creatorMonetise:salesOfTitle",
        textOpts: {
          title: {
            name: Ck
          }
        },
        padStartsOn: "content",
        exitButton: !0,
        children: (0, Uk.jsxs)("div", {
          className: "CreatorSkuSalesList",
          tabIndex: 0,
          "data-pad-focusable": !0,
          "data-pad-default-focus": !0,
          children: ["loading" === Ak.status && (0, Uk.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: (0, Uk.jsx)(Yk.b, {})
          }), "error" === Ak.status && (0, Uk.jsxs)("div", {
            className: "CreatorSkuSalesPending",
            children: [uk("creatorMonetise:salesOfFailed"), (0, Uk.jsx)(Qk.d, {
              onClick: () => {
                ck((kk => kk + 1))
              },
              children: uk("general:tryAgain")
            })]
          }), null !== Zk && 0 === Zk.sales.length && (0, Uk.jsx)("div", {
            className: "CreatorSkuSalesPending",
            children: uk("creatorMonetise:salesOfNone")
          }), void 0 !== (null === Zk || void 0 === Zk ? void 0 : Zk.totals) && Zk.sales.length > 0 && (0, Uk.jsx)("p", {
            className: "CreatorSkuSalesTotals",
            children: uk(Zk.totals.undone > 0 ? "creatorMonetise:salesOfTotalUndone" : "creatorMonetise:rowSales", {
              count: Zk.totals.sold,
              undone: Zk.totals.undone
            })
          }), null !== Zk && Zk.sales.length > 0 && (0, Uk.jsx)("ul", {
            className: "CreatorPayoutLines",
            children: Zk.sales.map((kk => (0, Uk.jsx)(Rk, {
              sale: kk,
              isOwn: Sk
            }, kk.index)))
          }), null !== ak && (0, Uk.jsxs)("div", {
            className: "CreatorSkuSalesFoot",
            children: [nk && (0, Uk.jsx)("span", {
              className: "CreatorSkuSalesMoreFailed",
              children: uk("creatorMonetise:salesOfFailed")
            }), (0, Uk.jsxs)("button", {
              type: "button",
              className: "StudioMonetiseLink StudioMonetiseArrowLink",
              disabled: lk,
              onClick: () => {
                var kk;
                kk = ak, pk(!0), fk(!1), wk(kk).then((ek => {
                  yk((Ck => Ck.before === kk ? {
                    ...Ck,
                    sales: [...Ck.sales, ...ek.sales],
                    before: ek.before
                  } : Ck))
                })).catch((kk => {
                  console.error("Failed to load more of a creator's sales", kk), fk(!0)
                })).finally((() => {
                  pk(!1)
                }))
              },
              children: [uk("creatorPayout:showMore", {
                count: Math.min(ak, Gk.A)
              }), (0, Uk.jsx)(Vk.c, {
                name: "angle-down"
              })]
            })]
          })]
        })
      })
    }

    function pk(kk) {
      let {
        schematicId: ek,
        sku: Ck,
        name: Sk,
        isOwn: Tk,
        close: wk
      } = kk;
      const {
        userContext: ik
      } = (0, Jk.b)(), Gk = (0, Xk.useCallback)((kk => (0, ck.A)(ik, ek, Ck, kk)), [ik, ek, Ck]);
      return (0, Uk.jsx)(lk, {
        name: Sk,
        isOwn: Tk,
        getPage: Gk,
        close: wk
      })
    }

    function nk(kk) {
      let {
        schematicId: ek,
        name: Ck,
        onSold: Sk,
        close: Tk
      } = kk;
      const {
        userContext: wk
      } = (0, Jk.b)(), ik = (0, Xk.useCallback)((async kk => {
        const Ck = await (0, ck.j)(wk, ek, kk);
        return null === kk && (Sk(Ck.sold), (0, xk.e)(wk, ek, Ck.sold)), {
          sales: Ck.sales.map((kk => {
            var ek;
            return {
              ...kk,
              title: null !== (ek = kk.productName) && void 0 !== ek ? ek : kk.sku
            }
          })),
          before: Ck.before,
          totals: {
            sold: Ck.sold,
            undone: Ck.undone
          }
        }
      }), [wk, ek, Sk]);
      return (0, Uk.jsx)(lk, {
        name: Ck,
        isOwn: !1,
        getPage: ik,
        close: Tk
      })
    }

    function fk(kk) {
      let {
        count: ek,
        analyticsId: Ck,
        renderPopup: wk
      } = kk;
      const {
        t: ik
      } = (0, Tk.D)(), [Gk, Vk] = (0, Xk.useState)(!1);
      return (0, Uk.jsxs)(Uk.Fragment, {
        children: [null !== ek && (0, Uk.jsx)("button", {
          type: "button",
          className: "CreatorProductRowCount StudioMonetiseLink",
          ...(0, Sk.getAnalyticsClickAttributes)({
            id: Ck
          }),
          onClick: () => {
            Vk(!0)
          },
          children: ik("creatorMonetise:rowSales", {
            count: ek
          })
        }), Gk && wk((() => {
          Vk(!1)
        }))]
      })
    }

    function Zk(kk) {
      let {
        schematicId: ek,
        sku: Ck,
        name: Xk,
        count: Sk,
        isOwn: Tk
      } = kk;
      return (0, Uk.jsx)(fk, {
        count: Sk,
        analyticsId: "studio_monetise.product_sales",
        renderPopup: kk => (0, Uk.jsx)(pk, {
          schematicId: ek,
          sku: Ck,
          name: Xk,
          isOwn: Tk,
          close: kk
        })
      })
    }

    function ak(kk) {
      let {
        schematicId: ek,
        name: Ck,
        count: Sk
      } = kk;
      const [Tk, wk] = (0, Xk.useState)(Sk);
      return (0, Xk.useEffect)((() => {
        wk(Sk)
      }), [Sk]), (0, Uk.jsx)(fk, {
        count: Tk,
        analyticsId: "studio_monetise.game_sales",
        renderPopup: kk => (0, Uk.jsx)(nk, {
          schematicId: ek,
          name: Ck,
          onSold: wk,
          close: kk
        })
      })
    }
  },
  10774: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      e: () => dk,
      h: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(10724),
      ik = Ck(10746),
      Gk = Ck(10513),
      Vk = Ck(1402);

    function Yk(kk) {
      let {
        product: ek,
        inReviewQueue: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Tk.D)();
      return (0, Vk.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, wk.j)(ek, Ck).map((kk => (0, Vk.jsx)("span", {
          className: Sk()("CreatorProductBadge", `CreatorProductBadge_${kk}`),
          children: Xk(`creatorMonetise:badge_${kk}`)
        }, kk)))
      })
    }

    function dk(kk) {
      let {
        product: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)();
      return null === ek.rejectionReason ? null : (0, Vk.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === ek.rejectionReason ? Ck("creatorMonetise:rejectedNoReason") : Ck("creatorMonetise:rejectedBecause", {
          reason: ek.rejectionReason
        })
      })
    }

    function uk(kk) {
      let {
        product: ek,
        action: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Tk.D)(), Sk = function(kk) {
        return "approved" === kk.status ? null !== kk.draft ? null : (0, wk.p)(kk) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, wk.y)(kk) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === kk.status ? "creatorMonetise:statusLine_rejected" : "disabled" === kk.status ? "product" === kk.kind ? "creatorMonetise:statusLine_disabled_product" : "creatorMonetise:statusLine_disabled_membership" : "product" === kk.kind ? "creatorMonetise:statusLine_pendingReview_product" : "creatorMonetise:statusLine_pendingReview_membership"
      }(ek), uk = (0, wk.y)(ek);
      return (0, Vk.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, Vk.jsx)(Yk, {
          product: ek,
          inReviewQueue: !1
        }), null !== Sk && (0, Vk.jsxs)("span", {
          className: "CreatorProductStatusLineText",
          children: [uk && (0, Vk.jsx)(Gk.d, {
            translationKey: Sk
          }), !uk && Xk(Sk)]
        }), null !== ek.draft && null !== ek.live && (0, Vk.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [Xk("creatorMonetise:sellingNow", {
            name: ek.live.name
          }), (0, Vk.jsx)(ik.e, {
            kind: ek.kind,
            price: ek.live.price
          })]
        }), (0, Vk.jsx)(dk, {
          product: ek
        }), Ck]
      })
    }
  },
  10513: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    Ck(10460);
    var Xk = Ck(1510),
      Sk = Ck(2407),
      Tk = Ck(10454),
      wk = Ck(1402);
    const ik = "help@bloxd.io";

    function Gk(kk) {
      let {
        translationKey: ek
      } = kk;
      const {
        t: Ck
      } = (0, Xk.D)(), Gk = (0, Tk.l)(), [Vk, Yk] = (0, Sk.e)(Ck, ek, "email");
      return (0, wk.jsxs)(wk.Fragment, {
        children: [Vk, Gk && (0, wk.jsx)("span", {
          className: "StudioMonetiseLink StudioMonetiseLinkOff",
          children: ik
        }), !Gk && (0, wk.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${ik}`,
          children: ik
        }), Yk]
      })
    }
  },
  10730: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      i: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(10532),
      Tk = Ck(1414),
      wk = Ck(10522);
    const ik = 3e4,
      Gk = 3e5;

    function Vk(kk) {
      const ek = [];
      for (let Ck = 0; Ck < kk.length; Ck += Sk.g) ek.push(kk.slice(Ck, Ck + Sk.g));
      return ek
    }
    const Yk = new WeakMap;
    async function dk(kk, ek, Ck) {
      var Xk, Sk;
      const Tk = Yk.get(kk),
        wk = await (null === Tk || void 0 === Tk || null === (Xk = Tk.get(ek)) || void 0 === Xk ? void 0 : Xk.answer);
      (null === wk || void 0 === wk || null === (Sk = wk.get(ek)) || void 0 === Sk ? void 0 : Sk.sold) !== Ck && (null === Tk || void 0 === Tk || Tk.delete(ek))
    }

    function uk(kk) {
      const {
        userContext: ek
      } = (0, Tk.b)(), [Ck, Sk] = (0, Xk.useState)(new Map), [dk, uk] = (0, Xk.useState)(new Map), Kk = kk.map((kk => {
        let {
          schematicId: ek
        } = kk;
        return ek
      })).join(",");
      return (0, Xk.useEffect)((() => {
        if ("" === Kk) return;
        const kk = Kk.split(",");
        let Ck = !1;
        for (const ik of function(kk, ek) {
            var Ck;
            const Xk = Date.now(),
              Sk = null !== (Ck = Yk.get(kk)) && void 0 !== Ck ? Ck : new Map;
            Yk.set(kk, Sk);
            const Tk = async ek => {
              const Ck = new Map;
              try {
                for (const Xk of await (0, wk.p)(kk, ek)) Ck.set(Xk.schematicId, Xk)
              } catch (Xk) {
                console.error("Failed to load games' sales counts", Xk)
              }
              for (const kk of ek) Ck.has(kk) || Sk.delete(kk);
              return Ck
            }, ik = ek.filter((kk => {
              var ek, Ck;
              return Xk - (null !== (ek = null === (Ck = Sk.get(kk)) || void 0 === Ck ? void 0 : Ck.readAt) && void 0 !== ek ? ek : -1 / 0) >= Gk
            }));
            for (const wk of Vk(ik)) {
              const kk = Tk(wk);
              for (const ek of wk) Sk.set(ek, {
                readAt: Xk,
                answer: kk
              })
            }
            return [...new Set(ek.map((kk => Sk.get(kk).answer)))]
          }(ek, kk)) ik.then((kk => {
          Ck || Sk((ek => new Map([...ek, ...kk])))
        }));
        const Xk = () => {
          (async function(kk, ek) {
            const Ck = await Promise.all(Vk(ek).map((ek => (0, wk.m)(kk, ek))));
            return new Map(Ck.flat().map((kk => {
              let {
                schematicId: ek,
                players: Ck
              } = kk;
              return [ek, Ck]
            })))
          })(ek, kk).then((kk => {
            Ck || uk(kk)
          })).catch((kk => {
            console.error("Failed to load games' live players", kk)
          }))
        };
        Xk();
        const Tk = setInterval(Xk, ik);
        return () => {
          Ck = !0, clearInterval(Tk)
        }
      }), [ek, Kk]), kk => {
        var ek, Xk;
        return {
          counts: null !== (ek = Ck.get(kk)) && void 0 !== ek ? ek : null,
          players: null !== (Xk = dk.get(kk)) && void 0 !== Xk ? Xk : null
        }
      }
    }
  },
  10754: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      f: () => uk,
      h: () => Yk,
      l: () => Qk,
      o: () => Gk,
      s: () => Kk,
      w: () => Vk,
      x: () => dk,
      z: () => ik
    });
    var Xk = Ck(1874),
      Sk = Ck(10534),
      Tk = Ck(10522);
    async function wk(kk, ek, Ck) {
      try {
        const kk = await Ck();
        return "saved" === kk.outcome ? {
          product: kk.product,
          problemKey: null
        } : "deleted" === kk.outcome || "conflict" === kk.outcome && null === kk.product ? {
          deleted: ek
        } : {
          product: "conflict" === kk.outcome ? kk.product : null,
          problemKey: (0, Sk.j)(kk, !1).key
        }
      } catch (Xk) {
        return console.error(`Failed to ${kk} a creator product`, Xk), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function ik(kk, ek, Ck) {
      return await wk("turn on or off", ek, (() => (0, Tk.G)(kk, {
        schematicId: ek.schematicId,
        sku: ek.sku,
        enabled: Ck,
        expectedVersion: ek.version
      })))
    }
    async function Gk(kk, ek) {
      return await wk("delete", ek, (() => (0, Tk.d)(kk, {
        schematicId: ek.schematicId,
        sku: ek.sku,
        expectedVersion: ek.version,
        submittedAt: ek.submittedAt,
        reviewedAt: ek.reviewedAt
      })))
    }
    async function Vk(kk, ek, Ck) {
      return await wk("resubmit", ek, (() => (0, Tk.K)(kk, {
        schematicId: ek.schematicId,
        sku: ek.sku,
        kind: ek.kind,
        listing: Ck,
        expectedVersion: ek.version
      })))
    }
    async function Yk(kk) {
      var ek, Ck;
      return !0 === await Xk.NotificationProvider.showPromptPopup({
        title: "creatorMonetise:deleteTitle",
        subtitle: "creatorMonetise:deleteLine",
        textOpts: {
          title: {
            name: null !== (ek = null === (Ck = kk.draft) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : kk.sku
          }
        },
        confirmText: "general:delete",
        cancelText: "general:cancel",
        tone: "destructive"
      }).getResult()
    }
    async function dk(kk, ek, Ck, Xk) {
      return await wk(Ck, ek, (() => (0, Tk.E)(kk, {
        schematicId: ek.schematicId,
        sku: ek.sku,
        decision: Ck,
        reason: Xk,
        expectedVersion: ek.version,
        submittedAt: ek.submittedAt
      })))
    }
    async function uk(kk) {
      var ek, Ck;
      const Sk = await Xk.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (ek = null === (Ck = kk.draft) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : kk.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof Sk && "submit" === (null === Sk || void 0 === Sk ? void 0 : Sk.type) ? Sk.value.trim() : null
    }

    function Kk(kk, ek) {
      var Ck, Xk;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:${ek?"stopLineDev":"stopLine"}_${kk.kind}`,
        textOpts: {
          title: {
            name: null !== (Ck = null === (Xk = kk.live) || void 0 === Xk ? void 0 : Xk.name) && void 0 !== Ck ? Ck : kk.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function Qk(kk) {
      return !0 === await Xk.NotificationProvider.showPromptPopup(Kk(kk, !0)).getResult()
    }

    function Jk(kk) {
      Xk.NotificationProvider.showAlertPopup({
        title: kk
      })
    }
  },
  10534: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => uk,
      d: () => ik,
      e: () => Pk,
      f: () => Jk,
      g: () => Vk,
      h: () => Kk,
      j: () => yk,
      n: () => ck,
      o: () => xk,
      q: () => Yk
    });
    var Xk = Ck(10532),
      Sk = Ck(10545),
      Tk = Ck(10541),
      wk = Ck(10724);
    const ik = {
        nameMax: Xk.w,
        descriptionMax: Xk.m,
        productMin: Xk.x.product.min.toLocaleString(),
        productMax: Xk.x.product.max.toLocaleString(),
        membershipMin: Xk.x.membership.min,
        membershipMax: Xk.x.membership.max,
        skusMax: Xk.t,
        pendingMax: Xk.p
      },
      Gk = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function Vk(kk, ek) {
      var Ck;
      return null !== (Ck = (0, Tk.h)(ek)) && void 0 !== Ck ? Ck : Gk[kk]
    }

    function Yk(kk) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Gk[kk],
        price: String(Xk.x[kk].min)
      }
    }

    function dk(kk) {
      var ek;
      return null !== (ek = kk.draft) && void 0 !== ek ? ek : kk.live
    }

    function uk(kk) {
      const ek = dk(kk);
      return null === ek ? {
        ...Yk(kk.kind),
        sku: kk.sku
      } : {
        sku: kk.sku,
        name: ek.name,
        description: ek.description,
        icon: ek.icon,
        price: String(ek.price)
      }
    }

    function Kk(kk) {
      return kk.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, Xk.z).replace(/_+$/, "")
    }

    function Qk(kk) {
      const ek = kk.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(ek) ? Number(ek.replace(/[,.']/g, "")) : NaN
    }

    function Jk(kk) {
      return {
        name: kk.name.trim(),
        description: kk.description.trim(),
        icon: kk.icon,
        price: Qk(kk.price)
      }
    }

    function Pk(kk, ek, Ck) {
      const Tk = {};
      null !== Ck && ((0, Xk.D)(ek.sku) ? Ck.some((kk => kk.sku === ek.sku)) && (Tk.sku = "creatorMonetise:skuTaken") : Tk.sku = "" === ek.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const wk = ek.name.trim();
      "" === wk ? Tk.name = "creatorMonetise:nameMissing" : wk.length > Xk.w && (Tk.name = "creatorMonetise:nameTooLong"), ek.description.trim().length > Xk.m && (Tk.description = "creatorMonetise:descriptionTooLong");
      const {
        min: ik,
        max: Gk
      } = Xk.x[kk], Vk = Qk(ek.price);
      return Vk >= ik && Vk <= Gk || (Tk.price = `creatorMonetise:priceRange_${kk}`), (0, Sk.m)(ek.icon) || (Tk.icon = "creatorMonetise:iconMissing"), Tk
    }

    function xk(kk, ek) {
      const Ck = dk(kk);
      return null !== Ck && 0 === (0, wk.g)(Ck, ek).length
    }

    function ck(kk, ek) {
      return null !== kk && xk(kk, Jk(ek))
    }

    function Ak(kk) {
      switch (kk.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${kk.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", kk), "creatorMonetise:saveFailed"
    }

    function yk(kk, ek) {
      if ("invalid" === kk.outcome) switch (kk.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: kk.problem, key: `creatorMonetise:invalid_${kk.problem}`
          };
        case "membershipPrice":
          return {
            field: "price", key: "creatorMonetise:membershipPriceLocked"
          };
        case "kindChange":
          return {
            field: null, key: "creatorMonetise:saveConflict"
          }
      }
      return "conflict" === kk.outcome && ek ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: Ak(kk)
      }
    }
  },
  10525: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      f: () => Sk
    });
    var Xk = Ck(10532);

    function Sk(kk, ek) {
      return kk.some((kk => kk.sku === ek.sku)) ? kk.map((kk => kk.sku === ek.sku ? ek : kk)) : [...kk, ek]
    }

    function Tk(kk) {
      return kk.reduce(((kk, ek) => kk + ek.products.filter(Xk.j).length), 0)
    }
  },
  10541: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      c: () => Jk,
      e: () => ik,
      g: () => Gk,
      h: () => xk
    });
    var Xk = Ck(10545),
      Sk = Ck(10553),
      Tk = Ck(10358);
    const wk = 120;

    function ik(kk) {
      return kk.replace(/-/g, " ")
    }

    function Gk(kk) {
      return ik(kk.toLowerCase()).replace(/\s+/g, " ").trim()
    }

    function Vk(kk, ek) {
      const Ck = [
        [],
        [],
        []
      ];
      for (const Xk of kk) {
        const kk = ik(Xk.toLowerCase()),
          Sk = kk.indexOf(ek); - 1 !== Sk && Ck[kk === ek ? 0 : 0 === Sk || " " === kk[Sk - 1] ? 1 : 2].push(Xk)
      }
      return Ck
    }

    function Yk(kk, ek) {
      if ("" === ek) {
        const ek = "items" === kk ? (0, Xk.e)() : Sk.f;
        return {
          shown: "items" === kk ? ek.slice(0, wk) : ek,
          total: ek.length
        }
      }
      const Ck = Vk((0, Xk.e)(), ek),
        Tk = Vk(Sk.f, ek),
        ik = [];
      let Gk = wk;
      for (let Xk = 0; Xk < Ck.length; Xk++) {
        const kk = Ck[Xk].slice(0, Gk);
        Gk -= kk.length, ik.push(...Tk[Xk], ...kk)
      }
      return {
        shown: ik,
        total: Ck.flat().length + Tk.flat().length
      }
    }

    function dk(kk) {
      return Gk(kk).split(" ").map((kk => kk.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
    }
    const uk = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "hourglass", "house", "ice-skate", "joystick", "lightbulb", "mitten", "moon", "mug-hot", "music", "palette", "pants", "paw", "rainbow", "robot", "rocket-launch", "scarf", "scissors", "shield", "shirt", "shoe", "skull", "snowflake", "snowman", "sparkle", "star", "stopwatch", "sword", "swords", "teddy-bear", "trophy", "truck", "wrench"]);

    function Kk(kk) {
      const ek = new Map;
      for (const Ck of kk) {
        const kk = dk(Ck).join(" ");
        ek.has(kk) || ek.set(kk, Ck)
      }
      return ek
    }
    let Qk = null;

    function Jk() {
      return Qk ??= {
        items: Kk((0, Xk.e)()),
        symbols: Kk(Sk.f.filter((kk => uk.has(kk))))
      }, Qk
    }

    function Pk(kk, ek) {
      for (let Ck = kk.length; Ck > 0; Ck--)
        for (let Xk = kk.length - Ck; Xk >= 0; Xk--) {
          const Sk = kk.slice(Xk, Xk + Ck),
            wk = Sk[Ck - 1];
          for (const kk of new Set([(0, Tk.o)(wk), wk])) {
            const Ck = ek.get([...Sk.slice(0, -1), kk].join(" "));
            if (void 0 !== Ck) return Ck
          }
        }
    }

    function xk(kk) {
      var ek, Ck;
      const {
        items: Xk,
        symbols: Sk
      } = Jk(), Tk = dk(kk);
      return null !== (ek = null !== (Ck = Pk(Tk, Xk)) && void 0 !== Ck ? Ck : Pk(Tk, Sk)) && void 0 !== ek ? ek : null
    }
  },
  10724: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => Kk,
      e: () => Vk,
      g: () => Jk,
      j: () => Sk,
      n: () => dk,
      p: () => Tk,
      s: () => Yk,
      t: () => ik,
      u: () => wk,
      y: () => Gk
    });
    var Xk = Ck(10532);

    function Sk(kk, ek) {
      const Ck = [];
      return "disabled" === kk.status ? Ck.push(kk.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === kk.status || "pendingReview" === kk.status && !ek) && Ck.push(kk.status), null === kk.draft || null === kk.live || ek ? Tk(kk) && Ck.push("changeRejected") : Ck.push("changePending"), Ck
    }

    function Tk(kk) {
      return ("approved" === kk.status || "disabled" === kk.status) && null !== kk.rejectionReason
    }

    function wk(kk) {
      return null !== kk.rejectionReason
    }

    function ik(kk) {
      return "disabled" === kk.status && !kk.disabledByDeveloper
    }

    function Gk(kk) {
      return "disabled" === kk.status && kk.disabledByDeveloper
    }

    function Vk(kk, ek) {
      return ek ? Gk(kk) : ik(kk)
    }

    function Yk(kk, ek) {
      return "approved" === kk.status || Vk(kk, ek) || ek && ik(kk)
    }

    function dk(kk) {
      return (0, Xk.j)(kk) || Yk(kk, !0)
    }
    const uk = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function Kk(kk) {
      return [...kk].sort(((kk, ek) => {
        const Ck = wk(kk) ? 0 : 1,
          Sk = wk(ek) ? 0 : 1,
          Tk = (0, Xk.j)(kk) ? 0 : 1,
          ik = (0, Xk.j)(ek) ? 0 : 1;
        return Ck - Sk || uk[kk.status] - uk[ek.status] || Tk - ik || (kk.sku < ek.sku ? -1 : kk.sku > ek.sku ? 1 : 0)
      }))
    }
    const Qk = Object.keys({
      name: !0,
      description: !0,
      icon: !0,
      price: !0
    });

    function Jk(kk, ek) {
      return Qk.filter((Ck => kk[Ck] !== ek[Ck]))
    }
  },
  10522: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Pk,
      E: () => dk,
      G: () => Vk,
      K: () => Gk,
      M: () => lk,
      N: () => pk,
      R: () => Uk,
      S: () => Qk,
      d: () => Yk,
      g: () => Rk,
      j: () => ck,
      m: () => yk,
      p: () => Ak,
      s: () => Jk,
      u: () => uk,
      w: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(2058),
      Tk = Ck(1414),
      wk = Ck(10286),
      ik = Ck(10525);
    async function Gk(kk, ek) {
      return await Sk.c.makeSocialApiRequest("/social/creator-products/upsert", kk, ek)
    }
    async function Vk(kk, ek) {
      return await Sk.c.makeSocialApiRequest("/social/creator-products/set-enabled", kk, ek)
    }
    async function Yk(kk, ek) {
      return await Sk.c.makeSocialApiRequest("/social/creator-products/delete", kk, ek)
    }
    async function dk(kk, ek) {
      return await Sk.c.makeSocialApiRequest("/social/creator-products/review", kk, ek)
    }
    async function uk(kk, ek) {
      const Ck = await Sk.c.makeSocialApiRequest("/social/creator-products/review-queue", kk, {
        cursor: ek
      }, {
        retries: 2
      });
      if ("ok" !== Ck.outcome) throw new Error(`Creator product review queue answered ${Ck.outcome}`);
      return {
        items: Ck.items,
        cursor: Ck.cursor
      }
    }
    async function Kk(kk, ek, Ck) {
      const Xk = await Sk.c.makeSocialApiRequest("/social/creator-products/on-sale", kk, void 0 === Ck ? {
        cursor: ek
      } : {
        cursor: ek,
        schematicId: Ck
      }, {
        retries: 2
      });
      if ("ok" !== Xk.outcome) throw new Error(`Creator products on sale answered ${Xk.outcome}`);
      return {
        items: Xk.items,
        gamesWithMore: Xk.gamesWithMore,
        cursor: Xk.cursor
      }
    }

    function Qk(kk) {
      const {
        userContext: ek,
        isUserContextUpdating: Ck
      } = (0, Tk.b)();
      return (0, wk.e)((async () => {
        const Ck = await Sk.c.makeSocialApiRequest("/social/creator-sales/summary", ek, {
          schematicId: kk
        }, {
          retries: 2
        });
        if ("ok" !== Ck.outcome) throw new Error(`Creator sales summary answered ${Ck.outcome}`);
        return Ck.summary
      }), [ek, kk], !Ck, "Failed to load creator sales")
    }
    async function Jk(kk, ek, Ck) {
      const Xk = await Sk.c.makeSocialApiRequest("/social/creator-sales/members", kk, {
        schematicId: ek,
        sku: Ck
      }, {
        retries: 2
      });
      if ("ok" !== Xk.outcome) throw new Error(`Creator membership members answered ${Xk.outcome}`);
      return Xk.members
    }
    async function Pk(kk, ek, Ck, Xk) {
      const Tk = await Sk.c.makeSocialApiRequest("/social/creator-sales/of-sku", kk, {
        schematicId: ek,
        sku: Ck,
        before: Xk
      }, {
        retries: 2
      });
      if ("ok" !== Tk.outcome) throw new Error(`Creator sku sales answered ${Tk.outcome}`);
      return Tk.page
    }
    async function xk(kk, ek, Ck, Xk) {
      const Tk = await Sk.c.makeSocialApiRequest(ek, kk, Ck, {
        retries: Xk
      });
      if ("ok" !== Tk.outcome) throw new Error(`${ek} answered ${Tk.outcome}`);
      return Tk
    }
    async function ck(kk, ek, Ck) {
      return (await xk(kk, "/social/creator-sales/of-game", {
        schematicId: ek,
        before: Ck
      }, 2)).page
    }
    async function Ak(kk, ek) {
      return (await xk(kk, "/social/creator-sales/counts", {
        schematicIds: ek
      }, 2)).games
    }
    async function yk(kk, ek) {
      return (await xk(kk, "/social/creator-products/live-players", {
        schematicIds: ek
      }, 0)).games
    }

    function Uk(kk, ek) {
      const {
        userContext: Ck,
        isUserContextUpdating: Xk
      } = (0, Tk.b)();
      return (0, wk.e)((async () => {
        const ek = await Sk.c.makeSocialApiRequest("/social/creator-payout/progress", Ck, void 0 === kk ? {} : {
          ownerDbId: kk
        }, {
          retries: 2
        });
        if ("ok" !== ek.outcome) throw new Error(`Creator payout progress answered ${ek.outcome}`);
        return ek.progress
      }), [Ck, kk], ek && !Xk, "Failed to load creator payout progress")
    }
    async function Rk(kk, ek) {
      const Ck = await Sk.c.makeSocialApiRequest("/social/creator-products/list", kk, {
        schematicId: ek
      }, {
        retries: 2
      });
      if ("ok" !== Ck.outcome) throw new Error(`Creator products answered ${Ck.outcome}`);
      return {
        schematicId: ek,
        ownerDbId: Ck.ownerDbId,
        products: Ck.products
      }
    }

    function lk(kk) {
      const {
        userContext: ek,
        isUserContextUpdating: Ck
      } = (0, Tk.b)(), [Sk, Gk] = (0, wk.i)((async () => await Rk(ek, kk)), [ek, kk], !Ck, "Failed to load creator products", {
        keepOnReload: ek => ek.schematicId === kk
      });
      return {
        state: Sk,
        onProduct: (0, Xk.useCallback)((kk => {
          Gk((ek => ({
            ...ek,
            products: (0, ik.f)(ek.products, kk)
          })))
        }), [Gk]),
        onDeleted: (0, Xk.useCallback)((kk => {
          Gk((ek => {
            const Ck = ek.products.filter((ek => ek.sku !== kk.sku));
            return {
              ...ek,
              products: Ck
            }
          }))
        }), [Gk])
      }
    }

    function pk(kk, ek) {
      const {
        userContext: Ck,
        isUserContextUpdating: Gk
      } = (0, Tk.b)(), [Vk, Yk] = (0, wk.i)((async () => await async function(kk, ek) {
        const Ck = await Sk.c.makeSocialApiRequest("/social/creator-products/games", kk, void 0 === ek ? {} : {
          ownerDbId: ek
        }, {
          retries: 2
        });
        if ("ok" !== Ck.outcome) throw new Error(`Creator product games answered ${Ck.outcome}`);
        return Ck.games
      }(Ck, kk)), [Ck, kk], ek && !Gk, "Failed to load creator products");
      return {
        state: Vk,
        onProduct: (0, Xk.useCallback)((kk => {
          Yk((ek => ek.map((ek => ek.schematicId !== kk.schematicId ? ek : {
            ...ek,
            products: (0, ik.f)(ek.products, kk)
          }))))
        }), [Yk])
      }
    }
  },
  10768: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1510);

    function Sk(kk, ek) {
      const Ck = new Date(ek).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
      return (0, Xk.g)(kk, "creatorPayout:salesTitle", ek, {
        day: "numeric",
        month: "short",
        year: Ck,
        hour: "2-digit",
        minute: "2-digit"
      })
    }
  },
  10749: (kk, ek, Ck) => {
    function Xk(kk, ek, Ck, Xk) {
      return Ck && Xk ? kk("creatorPayout:buyerYou") : null !== ek && void 0 !== ek ? ek : kk("creatorPayout:buyerDeleted")
    }
    Ck.d(ek, {
      b: () => Xk
    })
  },
  8626: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    var Xk = Ck(62);
    let Sk = null;

    function Tk() {
      const [kk, ek] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        let kk = !1;
        return Sk ??= Promise.all([Ck.e(102), Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(39), Ck.e(179)]).then((() => Ck(43715))), Sk.then((Ck => {
          kk || ek(Ck)
        }), (kk => {
          console.error("Could not load the default textures", kk), Sk = null
        })), () => {
          kk = !0
        }
      }), []), kk
    }
  },
  10558: (kk, ek, Ck) => {
    function Xk(kk) {
      let ek = Tk[kk];
      const Ck = kk.split(" ");
      if (Ck.splice(Ck.length - 2, 2), Ck.length > 0) {
        const kk = Ck.join(" "),
          Xk = Sk[kk];
        Xk && (ek = Xk)
      }
      return ek
    }
    Ck.d(ek, {
      b: () => Tk,
      d: () => Xk
    });
    const Sk = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      Tk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10709: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  10545: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      i: () => xk,
      k: () => Qk,
      l: () => dk,
      m: () => uk
    });
    var Xk = Ck(10553),
      Sk = Ck(10561),
      Tk = Ck(10558),
      wk = Ck(145);
    const ik = new Set(["Air", "Unloaded", "temp"]),
      Gk = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Vk = new Set(Xk.f);

    function Yk(kk) {
      var ek;
      return !ik.has(kk) && !Gk.test(kk) && (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.name) === kk
    }

    function dk(kk) {
      return Vk.has(kk)
    }

    function uk(kk) {
      return Yk(kk) || dk(kk)
    }
    const Kk = ["SuperGem", "MemberCore"];

    function Qk(kk) {
      return Kk.includes(kk)
    }
    let Jk = null;

    function Pk() {
      return null === Jk && (Sk.c.finish(), Jk = Object.keys(Sk.e).filter(Yk).sort(((kk, ek) => Number(void 0 === Sk.e[kk].type) - Number(void 0 === Sk.e[ek].type)))), Jk
    }

    function xk(kk) {
      var ek, Ck;
      return ("GrayscaleArmour" === (null === (ek = (0, wk.e)(Sk.e, kk)) || void 0 === ek ? void 0 : ek.type) || Object.hasOwn(Tk.b, kk)) && null !== (Ck = (0, Tk.d)(kk)) && void 0 !== Ck ? Ck : null
    }
  },
  10532: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Qk,
      D: () => Tk,
      e: () => Kk,
      g: () => Jk,
      j: () => uk,
      m: () => ik,
      p: () => dk,
      r: () => Vk,
      t: () => Yk,
      w: () => wk,
      x: () => Gk,
      z: () => Xk
    });
    const Xk = 32,
      Sk = new RegExp(`^[a-z0-9_]{1,${Xk}}$`);

    function Tk(kk) {
      return "string" === typeof kk && Sk.test(kk)
    }
    const wk = 40,
      ik = 200,
      Gk = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      Vk = {
        product: 30,
        membership: 5
      },
      Yk = 100,
      dk = 20;

    function uk(kk) {
      return void 0 !== kk.draft && null !== kk.draft && "rejected" !== kk.status
    }

    function Kk(kk) {
      return void 0 === kk.live || null === kk.live
    }
    const Qk = 50,
      Jk = 50
  },
  10553: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Xk,
      f: () => Sk
    });
    const Xk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Sk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10682: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk,
      e: () => Tk
    });
    var Xk = Ck(10602);
    const Sk = "Air",
      Tk = new Xk.h(Sk, 0, "", (0, Xk.u)(""))
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);