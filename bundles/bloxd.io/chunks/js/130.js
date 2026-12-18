export const id = 130;
export const ids = [130];
export const modules = {
  9672: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le
    });
    Ne(9676);
    var Me = Ne(1535),
      qe = Ne(2345),
      ye = Ne(1411);
    const Ye = "help@bloxd.io";

    function te(ee, Pe, Ne) {
      return "deletionPending" === Ne.reason ? ee("creatorMonetise:heldDeletionPending") : null === Ne.until ? ee("creatorMonetise:heldBanned") : ee("creatorMonetise:heldBannedUntil", {
        date: (0, Me.g)(Pe, "creatorMonetise:heldBannedUntil", Ne.until, {
          dateStyle: "medium"
        })
      })
    }

    function le(ee) {
      let {
        status: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: le
      } = (0, Me.D)();
      if (null === Pe.revokedAt && null !== Pe.hold) return (0, ye.jsx)("div", {
        className: "StudioPageMessage",
        children: te(Ne, le.code, Pe.hold)
      });
      null === Pe.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", Pe.dbId);
      const [se, Qe] = (0, qe.b)(Ne, "creatorMonetise:revokedLine", "email");
      return (0, ye.jsxs)("div", {
        className: "StudioPageMessage",
        children: [se, (0, ye.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${Ye}`,
          children: Ye
        }), Qe]
      })
    }
  },
  9968: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le
    });
    var Me = Ne(64),
      qe = Ne(9709),
      ye = Ne(1874),
      Ye = Ne(2838),
      te = Ne(1411);
    const le = (0, Me.memo)((function(ee) {
      var Pe;
      let {
        name: Ne,
        assets: le
      } = ee;
      const se = (0, qe.m)(Ne),
        Qe = se ? null : null !== (Pe = null === le || void 0 === le ? void 0 : le.getItemIconUrl(Ne)) && void 0 !== Pe ? Pe : null,
        xe = (0, qe.i)(Ne),
        [Re, Le] = (0, Me.useState)(null),
        me = null !== Qe && Qe !== Re ? Qe : null,
        he = () => {
          console.warn(`Creator product icon: could not load ${Ne}'s texture`), Le(me)
        };
      return (0, te.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [se && (0, te.jsx)(ye.b, {
          name: Ne
        }), null !== me && null !== xe && (0, te.jsx)(Ye.c, {
          url: me,
          colour: `rgb(${xe.join(", ")})`,
          alt: "",
          onError: he
        }), null !== me && null === xe && (0, te.jsx)("img", {
          src: me,
          alt: "",
          loading: "lazy",
          onError: he
        })]
      })
    }))
  },
  9976: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => Ye
    });
    var Me = Ne(4217),
      qe = Ne(1411);

    function ye(ee) {
      let {
        kind: Pe
      } = ee;
      return "product" === Pe ? (0, qe.jsx)(Me.h, {}) : (0, qe.jsx)(Me.c, {})
    }

    function Ye(ee) {
      let {
        kind: Pe,
        price: Ne
      } = ee;
      return (0, qe.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, qe.jsx)(ye, {
          kind: Pe
        }), Ne.toLocaleString()]
      })
    }
  },
  9953: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Fe
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(9692),
      te = Ne(1535),
      le = Ne(1874),
      se = Ne(1623),
      Qe = Ne(1974),
      xe = Ne(1458),
      Re = Ne(9956),
      Le = Ne(9968),
      me = Ne(9976),
      he = Ne(9984),
      ue = Ne(9963),
      He = Ne(9988),
      Xe = Ne(1411);

    function de(ee) {
      var Pe;
      let {
        listing: Ne,
        sku: Me
      } = ee;
      const {
        t: qe
      } = (0, te.D)();
      return (0, Xe.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, Xe.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : Me
        }), null !== Ne && "" !== Ne.description && (0, Xe.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: Ne.description
        }), (0, Xe.jsx)("div", {
          className: "CreatorProductRowSku",
          children: qe("creatorMonetise:skuShort", {
            sku: Me
          })
        })]
      })
    }

    function Ve(ee) {
      let {
        product: Pe,
        assets: Ne,
        withSaleActions: Me,
        onProduct: qe
      } = ee;
      const {
        t: se
      } = (0, te.D)(), {
        userContext: he
      } = (0, xe.d)(), [Ve, Fe] = (0, ye.useState)(!1), [Se, Ze] = (0, ye.useState)(!1);
      if (!(0, He.e)(Pe, Me)) return null;
      const je = Me && (0, He.b)(Pe),
        Ke = (0, Ye.d)(Pe),
        ze = ee => {
          Fe(!0), ee.then((ee => {
            let {
              product: Pe,
              problemKey: Ne
            } = ee;
            Fe(!1), null !== Pe && qe(Pe), null !== Ne && (0, ue.d)(Ne)
          }))
        };
      return (0, Xe.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== Pe.draft && null !== Pe.live && (0, Xe.jsxs)("div", {
          className: "CreatorProductDevChange",
          children: [(0, Xe.jsx)("span", {
            className: "CreatorProductDevChangeLabel",
            children: se("creatorMonetise:devChange")
          }), (0, Xe.jsx)(Le.e, {
            name: Pe.draft.icon,
            assets: Ne
          }), (0, Xe.jsx)(de, {
            listing: Pe.draft,
            sku: Pe.sku
          }), (0, Xe.jsx)(me.f, {
            kind: Pe.kind,
            price: Pe.draft.price
          })]
        }), Ke && (0, Xe.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, Xe.jsxs)(Qe.m, {
            loading: Ve,
            disabled: Se,
            onClick: () => {
              ze((0, ue.l)(he, Pe, "approve"))
            },
            children: [(0, Xe.jsx)(le.b, {
              name: "check"
            }), se("creatorMonetise:approve")]
          }), (0, Xe.jsxs)(Qe.R, {
            disabled: Ve || Se,
            onClick: () => {
              Ze(!0), (0, ue.e)(Pe).then((ee => {
                Ze(!1), null !== ee && ze((0, ue.l)(he, Pe, "reject", ee))
              }))
            },
            children: [(0, Xe.jsx)(le.b, {
              name: "xmark"
            }), se("creatorMonetise:reject")]
          })]
        }), je && (0, Xe.jsx)(Re.c, {
          product: Pe,
          disabled: Ve || Se,
          asDeveloper: !0,
          askStop: () => {
            Ze(!0), (0, ue.f)(Pe).then((ee => {
              Ze(!1), ee && ze((0, ue.m)(he, Pe, !1))
            }))
          },
          act: ze
        })]
      })
    }
    const Fe = (0, ye.memo)((function(ee) {
      var Pe;
      let {
        product: Ne,
        assets: Me,
        isDeveloper: ye,
        onEdit: xe,
        onProduct: Re,
        inReviewQueue: ue = !1
      } = ee;
      const {
        t: He
      } = (0, te.D)(), Fe = null !== (Pe = Ne.live) && void 0 !== Pe ? Pe : Ne.draft;
      return (0, Xe.jsxs)(se.e, {
        level: 2,
        surface: "card",
        as: "li",
        className: qe()("CreatorProductRow", {
          CreatorProductRowReviewing: ye && (0, Ye.d)(Ne)
        }),
        children: [(0, Xe.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== Fe && (0, Xe.jsx)(Le.e, {
            name: Fe.icon,
            assets: Me
          }), (0, Xe.jsx)(de, {
            listing: Fe,
            sku: Ne.sku
          }), (0, Xe.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [null !== Fe && (0, Xe.jsx)(me.f, {
              kind: Ne.kind,
              price: Fe.price
            }), (0, Xe.jsx)(he.e, {
              product: Ne,
              inReviewQueue: ue
            })]
          }), void 0 !== xe && (0, Xe.jsxs)(Qe.Z, {
            className: "CreatorProductRowEdit",
            onClick: () => {
              xe(Ne.sku)
            },
            children: [(0, Xe.jsx)(le.b, {
              name: "pen"
            }), He("general:edit")]
          })]
        }), (0, Xe.jsx)(he.h, {
          product: Ne
        }), ye && (0, Xe.jsx)(Ve, {
          product: Ne,
          assets: Me,
          withSaleActions: !ue && (void 0 === xe || Ne.disabledByDeveloper),
          onProduct: Re
        })]
      })
    }))
  },
  9956: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      d: () => Qe
    });
    var Me = Ne(1535),
      qe = Ne(1838),
      ye = Ne(1974),
      Ye = Ne(1458),
      te = Ne(9963),
      le = Ne(1411);

    function se(ee) {
      let {
        product: Pe,
        disabled: Ne,
        asDeveloper: qe,
        askStop: se,
        act: Qe
      } = ee;
      const {
        t: xe
      } = (0, Me.D)(), {
        userContext: Re
      } = (0, Ye.d)(), Le = "disabled" === Pe.status && !Pe.disabledByDeveloper;
      return (0, le.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === Pe.status && (0, le.jsx)(ye.V, {
          disabled: Ne,
          padDestructive: !0,
          onClick: se,
          children: xe("creatorMonetise:stop")
        }), "disabled" === Pe.status && (qe || Le) && (0, le.jsx)(ye.e, {
          disabled: Ne,
          onClick: () => {
            Qe((0, te.m)(Re, Pe, !0))
          },
          children: xe("creatorMonetise:sellAgain")
        }), qe && Le && (0, le.jsx)(ye.V, {
          disabled: Ne,
          padDestructive: !0,
          onClick: () => {
            Qe((0, te.m)(Re, Pe, !1))
          },
          children: xe("creatorMonetise:lockOffSale")
        })]
      })
    }

    function Qe(ee) {
      let {
        product: Pe,
        saving: Ne,
        answer: Me,
        act: ye,
        onKeep: se
      } = ee;
      const {
        userContext: Qe
      } = (0, Ye.d)(), {
        confirmText: xe,
        cancelText: Re,
        ...Le
      } = (0, te.j)(Pe);
      return (0, le.jsx)(qe.j, {
        close: se,
        disablePressBackgroundToClose: Ne,
        className: "CreatorProductEditorStop",
        ...Le,
        confirm: {
          text: xe,
          loading: Ne,
          onClick: () => {
            ye((0, te.m)(Qe, Pe, !1))
          }
        },
        cancel: {
          text: Re,
          disabled: Ne,
          onClick: se
        },
        footer: Me
      })
    }
  },
  9984: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se,
      h: () => xe,
      i: () => Re
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(9988),
      te = Ne(9976),
      le = Ne(1411);

    function se(ee) {
      let {
        product: Pe,
        inReviewQueue: Ne
      } = ee;
      const {
        t: Me
      } = (0, ye.D)();
      return (0, le.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, Ye.c)(Pe, Ne).map((ee => (0, le.jsx)("span", {
          className: qe()("CreatorProductBadge", `CreatorProductBadge_${ee}`),
          children: Me(`creatorMonetise:badge_${ee}`)
        }, ee)))
      })
    }

    function Qe(ee) {
      return "approved" === ee.status ? null === ee.draft ? "creatorMonetise:statusLine_approved" : "creatorMonetise:statusLine_editPending" : "disabled" === ee.status ? ee.disabledByDeveloper ? "creatorMonetise:statusLine_disabledByDeveloper" : "creatorMonetise:statusLine_disabled" : `creatorMonetise:statusLine_${ee.status}`
    }

    function xe(ee) {
      let {
        product: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)();
      return null === Pe.rejectionReason ? null : (0, le.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === Pe.rejectionReason ? Ne("creatorMonetise:rejectedNoReason") : Ne("creatorMonetise:rejectedBecause", {
          reason: Pe.rejectionReason
        })
      })
    }

    function Re(ee) {
      let {
        product: Pe
      } = ee;
      const {
        t: Ne
      } = (0, ye.D)();
      return (0, le.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, le.jsx)(se, {
          product: Pe,
          inReviewQueue: !1
        }), (0, le.jsx)("span", {
          className: "CreatorProductStatusLineText",
          children: Ne(Qe(Pe))
        }), null !== Pe.draft && null !== Pe.live && (0, le.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [Ne("creatorMonetise:sellingNow", {
            name: Pe.live.name
          }), (0, le.jsx)(te.f, {
            kind: Pe.kind,
            price: Pe.live.price
          })]
        }), (0, le.jsx)(xe, {
          product: Pe
        })]
      })
    }
  },
  9963: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re,
      e: () => se,
      f: () => xe,
      j: () => Qe,
      l: () => le,
      m: () => te
    });
    var Me = Ne(1834),
      qe = Ne(9700),
      ye = Ne(9679);
    async function Ye(ee, Pe) {
      try {
        const ee = await Pe();
        return "saved" === ee.outcome ? {
          product: ee.product,
          problemKey: null
        } : {
          product: "conflict" === ee.outcome ? ee.product : null,
          problemKey: (0, qe.k)(ee)
        }
      } catch (Ne) {
        return console.error(`Failed to ${ee} a creator product`, Ne), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function te(ee, Pe, Ne) {
      return await Ye("turn on or off", (() => (0, ye.j)(ee, {
        schematicId: Pe.schematicId,
        sku: Pe.sku,
        enabled: Ne,
        expectedVersion: Pe.version
      })))
    }
    async function le(ee, Pe, Ne, Me) {
      return await Ye(Ne, (() => (0, ye.h)(ee, {
        schematicId: Pe.schematicId,
        sku: Pe.sku,
        decision: Ne,
        reason: Me,
        expectedVersion: Pe.version
      })))
    }
    async function se(ee) {
      var Pe, Ne;
      const qe = await Me.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (Pe = null === (Ne = ee.draft) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : ee.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof qe && "submit" === (null === qe || void 0 === qe ? void 0 : qe.type) ? qe.value.trim() : null
    }

    function Qe(ee) {
      var Pe, Ne;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:stopLine_${ee.kind}`,
        textOpts: {
          title: {
            name: null !== (Pe = null === (Ne = ee.live) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : ee.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function xe(ee) {
      return !0 === await Me.NotificationProvider.showPromptPopup(Qe(ee)).getResult()
    }

    function Re(ee) {
      Me.NotificationProvider.showAlertPopup({
        title: ee
      })
    }
  },
  9700: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      f: () => ye,
      h: () => Le,
      i: () => Re,
      k: () => he,
      m: () => Qe,
      p: () => ue,
      r: () => me,
      t: () => te
    });
    var Me = Ne(9692),
      qe = Ne(9709);
    const ye = {
        nameMax: Me.o,
        descriptionMax: Me.e,
        productMin: Me.s.product.min.toLocaleString(),
        productMax: Me.s.product.max.toLocaleString(),
        membershipMin: Me.s.membership.min,
        membershipMax: Me.s.membership.max,
        skusMax: Me.m,
        pendingMax: Me.g
      },
      Ye = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function te(ee) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: Ye[ee],
        price: String(Me.s[ee].min)
      }
    }

    function le(ee) {
      var Pe;
      return null !== (Pe = ee.draft) && void 0 !== Pe ? Pe : ee.live
    }

    function se(ee) {
      const Pe = le(ee);
      return null === Pe ? {
        ...te(ee.kind),
        sku: ee.sku
      } : {
        sku: ee.sku,
        name: Pe.name,
        description: Pe.description,
        icon: Pe.icon,
        price: String(Pe.price)
      }
    }

    function Qe(ee) {
      return ee.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, Me.w).replace(/_+$/, "")
    }

    function xe(ee) {
      const Pe = ee.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(Pe) ? Number(Pe.replace(/[,.']/g, "")) : NaN
    }

    function Re(ee) {
      return {
        name: ee.name.trim(),
        description: ee.description.trim(),
        icon: ee.icon,
        price: xe(ee.price)
      }
    }

    function Le(ee, Pe, Ne) {
      const ye = {};
      null !== Ne && ((0, Me.z)(Pe.sku) ? Ne.some((ee => ee.sku === Pe.sku)) && (ye.sku = "creatorMonetise:skuTaken") : ye.sku = "" === Pe.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const Ye = Pe.name.trim();
      "" === Ye ? ye.name = "creatorMonetise:nameMissing" : Ye.length > Me.o && (ye.name = "creatorMonetise:nameTooLong"), Pe.description.trim().length > Me.e && (ye.description = "creatorMonetise:descriptionTooLong");
      const {
        min: te,
        max: le
      } = Me.s[ee], se = xe(Pe.price);
      return se >= te && se <= le || (ye.price = `creatorMonetise:priceRange_${ee}`), (0, qe.o)(Pe.icon) || (ye.icon = "creatorMonetise:iconMissing"), ye
    }

    function me(ee, Pe) {
      const Ne = ee && le(ee);
      if (!Ne) return !1;
      const Me = Re(Pe);
      return Me.name === Ne.name && Me.description === Ne.description && Me.icon === Ne.icon && Me.price === Ne.price
    }

    function he(ee) {
      switch (ee.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${ee.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", ee), "creatorMonetise:saveFailed"
    }

    function ue(ee, Pe) {
      if ("invalid" === ee.outcome) switch (ee.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: ee.problem, key: `creatorMonetise:invalid_${ee.problem}`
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
      return "conflict" === ee.outcome && Pe ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: he(ee)
      }
    }
  },
  9687: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      e: () => qe
    });
    var Me = Ne(9692);

    function qe(ee, Pe) {
      return ee.some((ee => ee.sku === Pe.sku)) ? ee.map((ee => ee.sku === Pe.sku ? Pe : ee)) : [...ee, Pe]
    }

    function ye(ee) {
      return ee.reduce(((ee, Pe) => ee + Pe.products.filter(Me.d).length), 0)
    }
  },
  9988: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      c: () => qe,
      e: () => Ye,
      h: () => le
    });
    var Me = Ne(9692);

    function qe(ee, Pe) {
      const Ne = [];
      return "disabled" === ee.status ? Ne.push(ee.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === ee.status || "pendingReview" === ee.status && !Pe) && Ne.push(ee.status), null === ee.draft || null === ee.live || Pe || Ne.push("editPending"), Ne
    }

    function ye(ee) {
      return "approved" === ee.status || "disabled" === ee.status
    }

    function Ye(ee, Pe) {
      return (0, Me.d)(ee) || Pe && ye(ee)
    }
    const te = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function le(ee) {
      return [...ee].sort(((ee, Pe) => {
        const Ne = (0, Me.d)(ee) ? 0 : 1,
          qe = (0, Me.d)(Pe) ? 0 : 1;
        return te[ee.status] - te[Pe.status] || Ne - qe
      }))
    }
  },
  9679: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      e: () => Re,
      h: () => Qe,
      j: () => se,
      m: () => le,
      q: () => Le,
      r: () => me
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(1458),
      Ye = Ne(9524),
      te = Ne(9687);
    async function le(ee, Pe) {
      return await qe.c.makeSocialApiRequest("/social/creator-products/upsert", ee, Pe)
    }
    async function se(ee, Pe) {
      return await qe.c.makeSocialApiRequest("/social/creator-products/set-enabled", ee, Pe)
    }
    async function Qe(ee, Pe) {
      return await qe.c.makeSocialApiRequest("/social/creator-products/review", ee, Pe)
    }
    async function xe(ee, Pe) {
      const Ne = await qe.c.makeSocialApiRequest("/social/creator-products/review-queue", ee, {
        cursor: Pe
      }, {
        retries: 2
      });
      if ("ok" !== Ne.outcome) throw new Error(`Creator product review queue answered ${Ne.outcome}`);
      return {
        items: Ne.items,
        cursor: Ne.cursor
      }
    }
    async function Re(ee, Pe) {
      return await qe.c.makeSocialApiRequest("/social/creator-sales/summary", ee, {
        schematicId: Pe
      }, {
        retries: 2
      })
    }

    function Le(ee) {
      const {
        userContext: Pe,
        isUserContextUpdating: Ne
      } = (0, ye.d)(), [le, se] = (0, Ye.i)((async () => await async function(ee, Pe) {
        const Ne = await qe.c.makeSocialApiRequest("/social/creator-products/list", ee, {
          schematicId: Pe
        }, {
          retries: 2
        });
        if ("ok" !== Ne.outcome) throw new Error(`Creator products answered ${Ne.outcome}`);
        return {
          schematicId: Pe,
          ownerDbId: Ne.ownerDbId,
          products: Ne.products
        }
      }(Pe, ee)), [Pe, ee], !Ne, "Failed to load creator products", {
        keepOnReload: Pe => Pe.schematicId === ee
      });
      return {
        state: le,
        onProduct: (0, Me.useCallback)((ee => {
          se((Pe => ({
            ...Pe,
            products: (0, te.e)(Pe.products, ee)
          })))
        }), [se])
      }
    }

    function me(ee, Pe) {
      const {
        userContext: Ne,
        isUserContextUpdating: le
      } = (0, ye.d)(), [se, Qe] = (0, Ye.i)((async () => await async function(ee, Pe) {
        const Ne = await qe.c.makeSocialApiRequest("/social/creator-products/games", ee, void 0 === Pe ? {} : {
          ownerDbId: Pe
        }, {
          retries: 2
        });
        if ("ok" !== Ne.outcome) throw new Error(`Creator product games answered ${Ne.outcome}`);
        return Ne.games
      }(Ne, ee)), [Ne, ee], Pe && !le, "Failed to load creator products");
      return {
        state: se,
        onProduct: (0, Me.useCallback)((ee => {
          Qe((Pe => Pe.map((Pe => Pe.schematicId !== ee.schematicId ? Pe : {
            ...Pe,
            products: (0, te.e)(Pe.products, ee)
          }))))
        }), [Qe])
      }
    }
  },
  9945: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      f: () => ye,
      g: () => te
    });
    var Me = Ne(1341),
      qe = Ne(2058);

    function ye(ee) {
      return (0, qe.s)((0, Me.b)(ee), "monetise")
    }

    function Ye(ee) {
      return `${qe.w.monetise}/${encodeURIComponent(ee)}`
    }
    const te = "/docs/how-to-monetise-your-game"
  },
  7868: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(64);
    let qe = null;

    function ye() {
      const [ee, Pe] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        let ee = !1;
        return qe ??= Promise.all([Ne.e(104), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(178), Ne.e(40), Ne.e(181)]).then((() => Ne(42633))), qe.then((Ne => {
          ee || Pe(Ne)
        }), (ee => {
          console.error("Could not load the default textures", ee), qe = null
        })), () => {
          ee = !0
        }
      }), []), ee
    }
  },
  9722: (ee, Pe, Ne) => {
    function Me(ee) {
      let Pe = ye[ee];
      const Ne = ee.split(" ");
      if (Ne.splice(Ne.length - 2, 2), Ne.length > 0) {
        const ee = Ne.join(" "),
          Me = qe[ee];
        Me && (Pe = Me)
      }
      return Pe
    }
    Ne.d(Pe, {
      c: () => ye,
      g: () => Me
    });
    const qe = {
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
      ye = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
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
  9709: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me,
      i: () => he,
      m: () => xe,
      o: () => Re
    });
    var Me = Ne(9714),
      qe = Ne(9731),
      ye = Ne(9722),
      Ye = Ne(141);
    const te = new Set(["Air", "Unloaded", "temp"]),
      le = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      se = new Set(Me.h);

    function Qe(ee) {
      var Pe;
      return !te.has(ee) && !le.test(ee) && (null === (Pe = (0, Ye.e)(qe.t, ee)) || void 0 === Pe ? void 0 : Pe.name) === ee
    }

    function xe(ee) {
      return se.has(ee)
    }

    function Re(ee) {
      return Qe(ee) || xe(ee)
    }
    let Le = null;

    function me() {
      return Le ??= Object.keys(qe.t).filter(Qe).sort(((ee, Pe) => Number(void 0 === qe.t[ee].type) - Number(void 0 === qe.t[Pe].type))), Le
    }

    function he(ee) {
      var Pe, Ne;
      return ("GrayscaleArmour" === (null === (Pe = (0, Ye.e)(qe.t, ee)) || void 0 === Pe ? void 0 : Pe.type) || Object.hasOwn(ye.c, ee)) && null !== (Ne = (0, ye.g)(ee)) && void 0 !== Ne ? Ne : null
    }
  },
  9692: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Re,
      e: () => te,
      g: () => xe,
      i: () => se,
      m: () => Qe,
      o: () => Ye,
      s: () => le,
      w: () => Me,
      z: () => ye
    });
    const Me = 32,
      qe = new RegExp(`^[a-z0-9_]{1,${Me}}$`);

    function ye(ee) {
      return "string" === typeof ee && qe.test(ee)
    }
    const Ye = 40,
      te = 200,
      le = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      se = {
        product: 30,
        membership: 5
      },
      Qe = 100,
      xe = 20;

    function Re(ee) {
      return void 0 !== ee.draft && null !== ee.draft && "rejected" !== ee.status
    }
  },
  9714: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me,
      h: () => qe
    });
    const Me = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      qe = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9878: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      g: () => ye
    });
    var Me = Ne(9787);
    const qe = "Air",
      ye = Object.freeze(new Me.g(qe, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9676: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);