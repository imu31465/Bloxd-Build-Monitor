export const id = 130;
export const ids = [130];
export const modules = {
  9630: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    jk(9633);
    var rk = jk(1528),
      Yk = jk(2319),
      Qk = jk(1413);
    const wk = "help@bloxd.io";

    function Tk(kk, Rk, jk) {
      return "deletionPending" === jk.reason ? kk("creatorMonetise:heldDeletionPending") : null === jk.until ? kk("creatorMonetise:heldBanned") : kk("creatorMonetise:heldBannedUntil", {
        date: (0, rk.e)(Rk, "creatorMonetise:heldBannedUntil", jk.until, {
          dateStyle: "medium"
        })
      })
    }

    function ck(kk) {
      let {
        status: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: ck
      } = (0, rk.D)();
      if (null === Rk.revokedAt && null !== Rk.hold) return (0, Qk.jsx)("div", {
        className: "StudioPageMessage",
        children: Tk(jk, ck.code, Rk.hold)
      });
      null === Rk.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", Rk.dbId);
      const [yk, Uk] = (0, Yk.c)(jk, "creatorMonetise:revokedLine", "email");
      return (0, Qk.jsxs)("div", {
        className: "StudioPageMessage",
        children: [yk, (0, Qk.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${wk}`,
          children: wk
        }), Uk]
      })
    }
  },
  9873: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck
    });
    var rk = jk(76),
      Yk = jk(9657),
      Qk = jk(1867),
      wk = jk(2777),
      Tk = jk(1413);
    const ck = (0, rk.memo)((function(kk) {
      var Rk;
      let {
        name: jk,
        assets: ck
      } = kk;
      const yk = (0, Yk.h)(jk),
        Uk = yk ? null : null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.getItemIconUrl(jk)) && void 0 !== Rk ? Rk : null,
        Ak = (0, Yk.g)(jk),
        [Ck, Ek] = (0, rk.useState)(null),
        Gk = null !== Uk && Uk !== Ck ? Uk : null,
        Lk = () => {
          console.warn(`Creator product icon: could not load ${jk}'s texture`), Ek(Gk)
        };
      return (0, Tk.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [yk && (0, Tk.jsx)(Qk.e, {
          name: jk
        }), null !== Gk && null !== Ak && (0, Tk.jsx)(wk.b, {
          url: Gk,
          colour: `rgb(${Ak.join(", ")})`,
          alt: "",
          onError: Lk
        }), null !== Gk && null === Ak && (0, Tk.jsx)("img", {
          src: Gk,
          alt: "",
          loading: "lazy",
          onError: Lk
        })]
      })
    }))
  },
  9875: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      d: () => wk
    });
    var rk = jk(4277),
      Yk = jk(1413);

    function Qk(kk) {
      let {
        kind: Rk
      } = kk;
      return "product" === Rk ? (0, Yk.jsx)(rk.h, {}) : (0, Yk.jsx)(rk.f, {})
    }

    function wk(kk) {
      let {
        kind: Rk,
        price: jk
      } = kk;
      return (0, Yk.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, Yk.jsx)(Qk, {
          kind: Rk
        }), jk.toLocaleString()]
      })
    }
  },
  9855: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => lk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(9643),
      Tk = jk(1528),
      ck = jk(1867),
      yk = jk(1606),
      Uk = jk(1970),
      Ak = jk(1454),
      Ck = jk(9864),
      Ek = jk(9873),
      Gk = jk(9875),
      Lk = jk(9879),
      Dk = jk(9869),
      bk = jk(9885),
      Bk = jk(1413);

    function Ik(kk) {
      var Rk;
      let {
        listing: jk,
        sku: rk
      } = kk;
      const {
        t: Yk
      } = (0, Tk.D)();
      return (0, Bk.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, Bk.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : rk
        }), null !== jk && "" !== jk.description && (0, Bk.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: jk.description
        }), (0, Bk.jsx)("div", {
          className: "CreatorProductRowSku",
          children: Yk("creatorMonetise:skuShort", {
            sku: rk
          })
        })]
      })
    }

    function dk(kk) {
      let {
        product: Rk,
        assets: jk,
        withSaleActions: rk,
        onProduct: Yk
      } = kk;
      const {
        t: yk
      } = (0, Tk.D)(), {
        userContext: Lk
      } = (0, Ak.d)(), [dk, lk] = (0, Qk.useState)(!1), [Sk, qk] = (0, Qk.useState)(!1);
      if (!(0, bk.f)(Rk, rk)) return null;
      const nk = rk && (0, bk.d)(Rk),
        Kk = (0, wk.e)(Rk),
        ak = kk => {
          lk(!0), kk.then((kk => {
            let {
              product: Rk,
              problemKey: jk
            } = kk;
            lk(!1), null !== Rk && Yk(Rk), null !== jk && (0, Dk.c)(jk)
          }))
        };
      return (0, Bk.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== Rk.draft && null !== Rk.live && (0, Bk.jsxs)("div", {
          className: "CreatorProductDevChange",
          children: [(0, Bk.jsx)("span", {
            className: "CreatorProductDevChangeLabel",
            children: yk("creatorMonetise:devChange")
          }), (0, Bk.jsx)(Ek.c, {
            name: Rk.draft.icon,
            assets: jk
          }), (0, Bk.jsx)(Ik, {
            listing: Rk.draft,
            sku: Rk.sku
          }), (0, Bk.jsx)(Gk.d, {
            kind: Rk.kind,
            price: Rk.draft.price
          })]
        }), Kk && (0, Bk.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, Bk.jsxs)(Uk.j, {
            loading: dk,
            disabled: Sk,
            onClick: () => {
              ak((0, Dk.l)(Lk, Rk, "approve"))
            },
            children: [(0, Bk.jsx)(ck.e, {
              name: "check"
            }), yk("creatorMonetise:approve")]
          }), (0, Bk.jsxs)(Uk.T, {
            disabled: dk || Sk,
            onClick: () => {
              qk(!0), (0, Dk.e)(Rk).then((kk => {
                qk(!1), null !== kk && ak((0, Dk.l)(Lk, Rk, "reject", kk))
              }))
            },
            children: [(0, Bk.jsx)(ck.e, {
              name: "xmark"
            }), yk("creatorMonetise:reject")]
          })]
        }), nk && (0, Bk.jsx)(Ck.c, {
          product: Rk,
          disabled: dk || Sk,
          asDeveloper: !0,
          askStop: () => {
            qk(!0), (0, Dk.g)(Rk).then((kk => {
              qk(!1), kk && ak((0, Dk.n)(Lk, Rk, !1))
            }))
          },
          act: ak
        })]
      })
    }
    const lk = (0, Qk.memo)((function(kk) {
      var Rk;
      let {
        product: jk,
        assets: rk,
        isDeveloper: Qk,
        onEdit: Ak,
        onProduct: Ck,
        inReviewQueue: Dk = !1
      } = kk;
      const {
        t: bk
      } = (0, Tk.D)(), lk = null !== (Rk = jk.live) && void 0 !== Rk ? Rk : jk.draft;
      return (0, Bk.jsxs)(yk.b, {
        level: 2,
        surface: "card",
        as: "li",
        className: Yk()("CreatorProductRow", {
          CreatorProductRowReviewing: Qk && (0, wk.e)(jk)
        }),
        children: [(0, Bk.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== lk && (0, Bk.jsx)(Ek.c, {
            name: lk.icon,
            assets: rk
          }), (0, Bk.jsx)(Ik, {
            listing: lk,
            sku: jk.sku
          }), (0, Bk.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [null !== lk && (0, Bk.jsx)(Gk.d, {
              kind: jk.kind,
              price: lk.price
            }), (0, Bk.jsx)(Lk.b, {
              product: jk,
              inReviewQueue: Dk
            })]
          }), void 0 !== Ak && (0, Bk.jsxs)(Uk._, {
            className: "CreatorProductRowEdit",
            onClick: () => {
              Ak(jk.sku)
            },
            children: [(0, Bk.jsx)(ck.e, {
              name: "pen"
            }), bk("general:edit")]
          })]
        }), (0, Bk.jsx)(Lk.e, {
          product: jk
        }), Qk && (0, Bk.jsx)(dk, {
          product: jk,
          assets: rk,
          withSaleActions: !Dk && (void 0 === Ak || jk.disabledByDeveloper),
          onProduct: Ck
        })]
      })
    }))
  },
  9864: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      f: () => Uk
    });
    var rk = jk(1528),
      Yk = jk(1833),
      Qk = jk(1970),
      wk = jk(1454),
      Tk = jk(9869),
      ck = jk(1413);

    function yk(kk) {
      let {
        product: Rk,
        disabled: jk,
        asDeveloper: Yk,
        askStop: yk,
        act: Uk
      } = kk;
      const {
        t: Ak
      } = (0, rk.D)(), {
        userContext: Ck
      } = (0, wk.d)(), Ek = "disabled" === Rk.status && !Rk.disabledByDeveloper;
      return (0, ck.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === Rk.status && (0, ck.jsx)(Qk.V, {
          disabled: jk,
          padDestructive: !0,
          onClick: yk,
          children: Ak("creatorMonetise:stop")
        }), "disabled" === Rk.status && (Yk || Ek) && (0, ck.jsx)(Qk.d, {
          disabled: jk,
          onClick: () => {
            Uk((0, Tk.n)(Ck, Rk, !0))
          },
          children: Ak("creatorMonetise:sellAgain")
        }), Yk && Ek && (0, ck.jsx)(Qk.V, {
          disabled: jk,
          padDestructive: !0,
          onClick: () => {
            Uk((0, Tk.n)(Ck, Rk, !1))
          },
          children: Ak("creatorMonetise:lockOffSale")
        })]
      })
    }

    function Uk(kk) {
      let {
        product: Rk,
        saving: jk,
        answer: rk,
        act: Qk,
        onKeep: yk
      } = kk;
      const {
        userContext: Uk
      } = (0, wk.d)(), {
        confirmText: Ak,
        cancelText: Ck,
        ...Ek
      } = (0, Tk.h)(Rk);
      return (0, ck.jsx)(Yk.h, {
        close: yk,
        disablePressBackgroundToClose: jk,
        className: "CreatorProductEditorStop",
        ...Ek,
        confirm: {
          text: Ak,
          loading: jk,
          onClick: () => {
            Qk((0, Tk.n)(Uk, Rk, !1))
          }
        },
        cancel: {
          text: Ck,
          disabled: jk,
          onClick: yk
        },
        footer: rk
      })
    }
  },
  9879: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => yk,
      e: () => Ak,
      h: () => Ck
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(9885),
      Tk = jk(9875),
      ck = jk(1413);

    function yk(kk) {
      let {
        product: Rk,
        inReviewQueue: jk
      } = kk;
      const {
        t: rk
      } = (0, Qk.D)();
      return (0, ck.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, wk.e)(Rk, jk).map((kk => (0, ck.jsx)("span", {
          className: Yk()("CreatorProductBadge", `CreatorProductBadge_${kk}`),
          children: rk(`creatorMonetise:badge_${kk}`)
        }, kk)))
      })
    }

    function Uk(kk) {
      return "approved" === kk.status ? null === kk.draft ? "creatorMonetise:statusLine_approved" : "creatorMonetise:statusLine_editPending" : "disabled" === kk.status ? kk.disabledByDeveloper ? "creatorMonetise:statusLine_disabledByDeveloper" : "creatorMonetise:statusLine_disabled" : `creatorMonetise:statusLine_${kk.status}`
    }

    function Ak(kk) {
      let {
        product: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)();
      return null === Rk.rejectionReason ? null : (0, ck.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === Rk.rejectionReason ? jk("creatorMonetise:rejectedNoReason") : jk("creatorMonetise:rejectedBecause", {
          reason: Rk.rejectionReason
        })
      })
    }

    function Ck(kk) {
      let {
        product: Rk
      } = kk;
      const {
        t: jk
      } = (0, Qk.D)();
      return (0, ck.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, ck.jsx)(yk, {
          product: Rk,
          inReviewQueue: !1
        }), (0, ck.jsx)("span", {
          className: "CreatorProductStatusLineText",
          children: jk(Uk(Rk))
        }), null !== Rk.draft && null !== Rk.live && (0, ck.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [jk("creatorMonetise:sellingNow", {
            name: Rk.live.name
          }), (0, ck.jsx)(Tk.d, {
            kind: Rk.kind,
            price: Rk.live.price
          })]
        }), (0, ck.jsx)(Ak, {
          product: Rk
        })]
      })
    }
  },
  9869: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      e: () => yk,
      g: () => Ak,
      h: () => Uk,
      l: () => ck,
      n: () => Tk
    });
    var rk = jk(1828),
      Yk = jk(9648),
      Qk = jk(9635);
    async function wk(kk, Rk) {
      try {
        const kk = await Rk();
        return "saved" === kk.outcome ? {
          product: kk.product,
          problemKey: null
        } : {
          product: "conflict" === kk.outcome ? kk.product : null,
          problemKey: (0, Yk.p)(kk)
        }
      } catch (jk) {
        return console.error(`Failed to ${kk} a creator product`, jk), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function Tk(kk, Rk, jk) {
      return await wk("turn on or off", (() => (0, Qk.n)(kk, {
        schematicId: Rk.schematicId,
        sku: Rk.sku,
        enabled: jk,
        expectedVersion: Rk.version
      })))
    }
    async function ck(kk, Rk, jk, rk) {
      return await wk(jk, (() => (0, Qk.j)(kk, {
        schematicId: Rk.schematicId,
        sku: Rk.sku,
        decision: jk,
        reason: rk,
        expectedVersion: Rk.version
      })))
    }
    async function yk(kk) {
      var Rk, jk;
      const Yk = await rk.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (Rk = null === (jk = kk.draft) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : kk.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof Yk && "submit" === (null === Yk || void 0 === Yk ? void 0 : Yk.type) ? Yk.value.trim() : null
    }

    function Uk(kk) {
      var Rk, jk;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:stopLine_${kk.kind}`,
        textOpts: {
          title: {
            name: null !== (Rk = null === (jk = kk.live) || void 0 === jk ? void 0 : jk.name) && void 0 !== Rk ? Rk : kk.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function Ak(kk) {
      return !0 === await rk.NotificationProvider.showPromptPopup(Uk(kk)).getResult()
    }

    function Ck(kk) {
      rk.NotificationProvider.showAlertPopup({
        title: kk
      })
    }
  },
  9648: (kk, Rk, jk) => {
    jk.d(Rk, {
      A: () => Tk,
      d: () => yk,
      h: () => Qk,
      l: () => Ek,
      m: () => Ck,
      p: () => Lk,
      t: () => Uk,
      w: () => Dk,
      z: () => Gk
    });
    var rk = jk(9643),
      Yk = jk(9657);
    const Qk = {
        nameMax: rk.n,
        descriptionMax: rk.f,
        productMin: rk.r.product.min.toLocaleString(),
        productMax: rk.r.product.max.toLocaleString(),
        membershipMin: rk.r.membership.min,
        membershipMax: rk.r.membership.max,
        skusMax: rk.m,
        pendingMax: rk.h
      },
      wk = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function Tk(kk) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: wk[kk],
        price: String(rk.r[kk].min)
      }
    }

    function ck(kk) {
      var Rk;
      return null !== (Rk = kk.draft) && void 0 !== Rk ? Rk : kk.live
    }

    function yk(kk) {
      const Rk = ck(kk);
      return null === Rk ? {
        ...Tk(kk.kind),
        sku: kk.sku
      } : {
        sku: kk.sku,
        name: Rk.name,
        description: Rk.description,
        icon: Rk.icon,
        price: String(Rk.price)
      }
    }

    function Uk(kk) {
      return kk.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, rk.s).replace(/_+$/, "")
    }

    function Ak(kk) {
      const Rk = kk.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(Rk) ? Number(Rk.replace(/[,.']/g, "")) : NaN
    }

    function Ck(kk) {
      return {
        name: kk.name.trim(),
        description: kk.description.trim(),
        icon: kk.icon,
        price: Ak(kk.price)
      }
    }

    function Ek(kk, Rk, jk) {
      const Qk = {};
      null !== jk && ((0, rk.w)(Rk.sku) ? jk.some((kk => kk.sku === Rk.sku)) && (Qk.sku = "creatorMonetise:skuTaken") : Qk.sku = "" === Rk.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const wk = Rk.name.trim();
      "" === wk ? Qk.name = "creatorMonetise:nameMissing" : wk.length > rk.n && (Qk.name = "creatorMonetise:nameTooLong"), Rk.description.trim().length > rk.f && (Qk.description = "creatorMonetise:descriptionTooLong");
      const {
        min: Tk,
        max: ck
      } = rk.r[kk], yk = Ak(Rk.price);
      return yk >= Tk && yk <= ck || (Qk.price = `creatorMonetise:priceRange_${kk}`), (0, Yk.k)(Rk.icon) || (Qk.icon = "creatorMonetise:iconMissing"), Qk
    }

    function Gk(kk, Rk) {
      const jk = kk && ck(kk);
      if (!jk) return !1;
      const rk = Ck(Rk);
      return rk.name === jk.name && rk.description === jk.description && rk.icon === jk.icon && rk.price === jk.price
    }

    function Lk(kk) {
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

    function Dk(kk, Rk) {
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
      return "conflict" === kk.outcome && Rk ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: Lk(kk)
      }
    }
  },
  9641: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Qk,
      f: () => Yk
    });
    var rk = jk(9643);

    function Yk(kk, Rk) {
      return kk.some((kk => kk.sku === Rk.sku)) ? kk.map((kk => kk.sku === Rk.sku ? Rk : kk)) : [...kk, Rk]
    }

    function Qk(kk) {
      return kk.reduce(((kk, Rk) => kk + Rk.products.filter(rk.e).length), 0)
    }
  },
  9885: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      e: () => Yk,
      f: () => wk,
      i: () => ck
    });
    var rk = jk(9643);

    function Yk(kk, Rk) {
      const jk = [];
      return "disabled" === kk.status ? jk.push(kk.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === kk.status || "pendingReview" === kk.status && !Rk) && jk.push(kk.status), null === kk.draft || null === kk.live || Rk || jk.push("editPending"), jk
    }

    function Qk(kk) {
      return "approved" === kk.status || "disabled" === kk.status
    }

    function wk(kk, Rk) {
      return (0, rk.e)(kk) || Rk && Qk(kk)
    }
    const Tk = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function ck(kk) {
      return [...kk].sort(((kk, Rk) => {
        const jk = (0, rk.e)(kk) ? 0 : 1,
          Yk = (0, rk.e)(Rk) ? 0 : 1;
        return Tk[kk.status] - Tk[Rk.status] || jk - Yk
      }))
    }
  },
  9635: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ak,
      h: () => Ck,
      j: () => Uk,
      n: () => yk,
      r: () => ck,
      t: () => Ek,
      v: () => Gk
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(1454),
      wk = jk(9451),
      Tk = jk(9641);
    async function ck(kk, Rk) {
      return await Yk.d.makeSocialApiRequest("/social/creator-products/upsert", kk, Rk)
    }
    async function yk(kk, Rk) {
      return await Yk.d.makeSocialApiRequest("/social/creator-products/set-enabled", kk, Rk)
    }
    async function Uk(kk, Rk) {
      return await Yk.d.makeSocialApiRequest("/social/creator-products/review", kk, Rk)
    }
    async function Ak(kk, Rk) {
      const jk = await Yk.d.makeSocialApiRequest("/social/creator-products/review-queue", kk, {
        cursor: Rk
      }, {
        retries: 2
      });
      if ("ok" !== jk.outcome) throw new Error(`Creator product review queue answered ${jk.outcome}`);
      return {
        items: jk.items,
        cursor: jk.cursor
      }
    }
    async function Ck(kk, Rk) {
      return await Yk.d.makeSocialApiRequest("/social/creator-sales/summary", kk, {
        schematicId: Rk
      }, {
        retries: 2
      })
    }

    function Ek(kk) {
      const {
        userContext: Rk,
        isUserContextUpdating: jk
      } = (0, Qk.d)(), [ck, yk] = (0, wk.g)((async () => await async function(kk, Rk) {
        const jk = await Yk.d.makeSocialApiRequest("/social/creator-products/list", kk, {
          schematicId: Rk
        }, {
          retries: 2
        });
        if ("ok" !== jk.outcome) throw new Error(`Creator products answered ${jk.outcome}`);
        return {
          schematicId: Rk,
          ownerDbId: jk.ownerDbId,
          products: jk.products
        }
      }(Rk, kk)), [Rk, kk], !jk, "Failed to load creator products", {
        keepOnReload: Rk => Rk.schematicId === kk
      });
      return {
        state: ck,
        onProduct: (0, rk.useCallback)((kk => {
          yk((Rk => ({
            ...Rk,
            products: (0, Tk.f)(Rk.products, kk)
          })))
        }), [yk])
      }
    }

    function Gk(kk, Rk) {
      const {
        userContext: jk,
        isUserContextUpdating: ck
      } = (0, Qk.d)(), [yk, Uk] = (0, wk.g)((async () => await async function(kk, Rk) {
        const jk = await Yk.d.makeSocialApiRequest("/social/creator-products/games", kk, void 0 === Rk ? {} : {
          ownerDbId: Rk
        }, {
          retries: 2
        });
        if ("ok" !== jk.outcome) throw new Error(`Creator product games answered ${jk.outcome}`);
        return jk.games
      }(jk, kk)), [jk, kk], Rk && !ck, "Failed to load creator products");
      return {
        state: yk,
        onProduct: (0, rk.useCallback)((kk => {
          Uk((Rk => Rk.map((Rk => Rk.schematicId !== kk.schematicId ? Rk : {
            ...Rk,
            products: (0, Tk.f)(Rk.products, kk)
          }))))
        }), [Uk])
      }
    }
  },
  9847: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      f: () => Qk,
      h: () => Tk
    });
    var rk = jk(1356),
      Yk = jk(2061);

    function Qk(kk) {
      return (0, Yk.n)((0, rk.c)(kk), "monetise")
    }

    function wk(kk) {
      return `${Yk.q.monetise}/${encodeURIComponent(kk)}`
    }
    const Tk = "/docs/how-to-monetise-your-game"
  },
  7819: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk
    });
    var rk = jk(76);
    let Yk = null;

    function Qk() {
      const [kk, Rk] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        let kk = !1;
        return Yk ??= Promise.all([jk.e(104), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(178), jk.e(40), jk.e(181)]).then((() => jk(42902))), Yk.then((jk => {
          kk || Rk(jk)
        }), (kk => {
          console.error("Could not load the default textures", kk), Yk = null
        })), () => {
          kk = !0
        }
      }), []), kk
    }
  },
  9668: (kk, Rk, jk) => {
    function rk(kk) {
      let Rk = Qk[kk];
      const jk = kk.split(" ");
      if (jk.splice(jk.length - 2, 2), jk.length > 0) {
        const kk = jk.join(" "),
          rk = Yk[kk];
        rk && (Rk = rk)
      }
      return Rk
    }
    jk.d(Rk, {
      c: () => Qk,
      f: () => rk
    });
    const Yk = {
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
      Qk = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9832: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = {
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
  9657: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Gk,
      g: () => Lk,
      h: () => Ak,
      k: () => Ck
    });
    var rk = jk(9663),
      Yk = jk(9670),
      Qk = jk(9668),
      wk = jk(163);
    const Tk = new Set(["Air", "Unloaded", "temp"]),
      ck = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      yk = new Set(rk.f);

    function Uk(kk) {
      var Rk;
      return !Tk.has(kk) && !ck.test(kk) && (null === (Rk = (0, wk.b)(Yk.l, kk)) || void 0 === Rk ? void 0 : Rk.name) === kk
    }

    function Ak(kk) {
      return yk.has(kk)
    }

    function Ck(kk) {
      return Uk(kk) || Ak(kk)
    }
    let Ek = null;

    function Gk() {
      return Ek ??= Object.keys(Yk.l).filter(Uk).sort(((kk, Rk) => Number(void 0 === Yk.l[kk].type) - Number(void 0 === Yk.l[Rk].type))), Ek
    }

    function Lk(kk) {
      var Rk, jk;
      return ("GrayscaleArmour" === (null === (Rk = (0, wk.b)(Yk.l, kk)) || void 0 === Rk ? void 0 : Rk.type) || Object.hasOwn(Qk.c, kk)) && null !== (jk = (0, Qk.f)(kk)) && void 0 !== jk ? jk : null
    }
  },
  9643: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ck,
      f: () => Tk,
      h: () => Ak,
      l: () => yk,
      m: () => Uk,
      n: () => wk,
      r: () => ck,
      s: () => rk,
      w: () => Qk
    });
    const rk = 32,
      Yk = new RegExp(`^[a-z0-9_]{1,${rk}}$`);

    function Qk(kk) {
      return "string" === typeof kk && Yk.test(kk)
    }
    const wk = 40,
      Tk = 200,
      ck = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      yk = {
        product: 30,
        membership: 5
      },
      Uk = 100,
      Ak = 20;

    function Ck(kk) {
      return void 0 !== kk.draft && null !== kk.draft && "rejected" !== kk.status
    }
  },
  9663: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk,
      f: () => Yk
    });
    const rk = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Yk = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9791: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      d: () => Qk
    });
    var rk = jk(9713);
    const Yk = "Air",
      Qk = Object.freeze(new rk.e(Yk, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9633: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);