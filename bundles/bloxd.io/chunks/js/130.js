export const id = 130;
export const ids = [130];
export const modules = {
  9891: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU
    });
    eU(9894);
    var nU = eU(1527),
      FU = eU(2359),
      OU = eU(1435);
    const pU = "help@bloxd.io";

    function KU(UU, jU, eU) {
      return "deletionPending" === eU.reason ? UU("creatorMonetise:heldDeletionPending") : null === eU.until ? UU("creatorMonetise:heldBanned") : UU("creatorMonetise:heldBannedUntil", {
        date: (0, nU.h)(jU, "creatorMonetise:heldBannedUntil", eU.until, {
          dateStyle: "medium"
        })
      })
    }

    function TU(UU) {
      let {
        status: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: TU
      } = (0, nU.P)();
      if (null === jU.revokedAt && null !== jU.hold) return (0, OU.jsx)("div", {
        className: "StudioPageMessage",
        children: KU(eU, TU.code, jU.hold)
      });
      null === jU.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", jU.dbId);
      const [wU, qU] = (0, FU.e)(eU, "creatorMonetise:revokedLine", "email");
      return (0, OU.jsxs)("div", {
        className: "StudioPageMessage",
        children: [wU, (0, OU.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${pU}`,
          children: pU
        }), qU]
      })
    }
  },
  10164: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(70),
      FU = eU(9923),
      OU = eU(1899),
      pU = eU(2867),
      KU = eU(1435);
    const TU = (0, nU.memo)((function(UU) {
      var jU;
      let {
        name: eU,
        assets: TU
      } = UU;
      const wU = (0, FU.j)(eU),
        qU = wU ? null : null !== (jU = null === TU || void 0 === TU ? void 0 : TU.getItemIconUrl(eU)) && void 0 !== jU ? jU : null,
        uU = (0, FU.h)(eU),
        [AU, lU] = (0, nU.useState)(null),
        JU = null !== qU && qU !== AU ? qU : null,
        WU = () => {
          console.warn(`Creator product icon: could not load ${eU}'s texture`), lU(JU)
        };
      return (0, KU.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [wU && (0, KU.jsx)(OU.c, {
          name: eU
        }), null !== JU && null !== uU && (0, KU.jsx)(pU.d, {
          url: JU,
          colour: `rgb(${uU.join(", ")})`,
          alt: "",
          onError: WU
        }), null !== JU && null === uU && (0, KU.jsx)("img", {
          src: JU,
          alt: "",
          loading: "lazy",
          onError: WU
        })]
      })
    }))
  },
  10169: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => pU
    });
    var nU = eU(4297),
      FU = eU(1435);

    function OU(UU) {
      let {
        kind: jU
      } = UU;
      return "product" === jU ? (0, FU.jsx)(nU.h, {}) : (0, FU.jsx)(nU.d, {})
    }

    function pU(UU) {
      let {
        kind: jU,
        price: eU
      } = UU;
      return (0, FU.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, FU.jsx)(OU, {
          kind: jU
        }), eU.toLocaleString()]
      })
    }
  },
  10149: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => DU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(9913),
      KU = eU(1527),
      TU = eU(1899),
      wU = eU(1621),
      qU = eU(1979),
      uU = eU(1468),
      AU = eU(10151),
      lU = eU(10164),
      JU = eU(10169),
      WU = eU(10175),
      aU = eU(10159),
      zU = eU(10177),
      fU = eU(1435);

    function tU(UU) {
      var jU;
      let {
        listing: eU,
        sku: nU
      } = UU;
      const {
        t: FU
      } = (0, KU.P)();
      return (0, fU.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, fU.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (jU = null === eU || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : nU
        }), null !== eU && "" !== eU.description && (0, fU.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: eU.description
        }), (0, fU.jsx)("div", {
          className: "CreatorProductRowSku",
          children: FU("creatorMonetise:skuShort", {
            sku: nU
          })
        })]
      })
    }

    function HU(UU) {
      let {
        product: jU,
        assets: eU,
        withSaleActions: nU,
        onProduct: FU
      } = UU;
      const {
        t: wU
      } = (0, KU.P)(), {
        userContext: WU
      } = (0, uU.b)(), [HU, DU] = (0, OU.useState)(!1), [RU, LU] = (0, OU.useState)(!1);
      if (!(0, zU.h)(jU, nU)) return null;
      const SU = nU && (0, zU.c)(jU),
        cU = (0, pU.d)(jU),
        NU = UU => {
          DU(!0), UU.then((UU => {
            let {
              product: jU,
              problemKey: eU
            } = UU;
            DU(!1), null !== jU && FU(jU), null !== eU && (0, aU.d)(eU)
          }))
        };
      return (0, fU.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== jU.draft && null !== jU.live && (0, fU.jsxs)("div", {
          className: "CreatorProductDevChange",
          children: [(0, fU.jsx)("span", {
            className: "CreatorProductDevChangeLabel",
            children: wU("creatorMonetise:devChange")
          }), (0, fU.jsx)(lU.b, {
            name: jU.draft.icon,
            assets: eU
          }), (0, fU.jsx)(tU, {
            listing: jU.draft,
            sku: jU.sku
          }), (0, fU.jsx)(JU.f, {
            kind: jU.kind,
            price: jU.draft.price
          })]
        }), cU && (0, fU.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, fU.jsxs)(qU.o, {
            loading: HU,
            disabled: RU,
            onClick: () => {
              NU((0, aU.l)(WU, jU, "approve"))
            },
            children: [(0, fU.jsx)(TU.c, {
              name: "check"
            }), wU("creatorMonetise:approve")]
          }), (0, fU.jsxs)(qU.T, {
            disabled: HU || RU,
            onClick: () => {
              LU(!0), (0, aU.f)(jU).then((UU => {
                LU(!1), null !== UU && NU((0, aU.l)(WU, jU, "reject", UU))
              }))
            },
            children: [(0, fU.jsx)(TU.c, {
              name: "xmark"
            }), wU("creatorMonetise:reject")]
          })]
        }), SU && (0, fU.jsx)(AU.d, {
          product: jU,
          disabled: HU || RU,
          asDeveloper: !0,
          askStop: () => {
            LU(!0), (0, aU.g)(jU).then((UU => {
              LU(!1), UU && NU((0, aU.o)(WU, jU, !1))
            }))
          },
          act: NU
        })]
      })
    }
    const DU = (0, OU.memo)((function(UU) {
      var jU;
      let {
        product: eU,
        assets: nU,
        isDeveloper: OU,
        onEdit: uU,
        onProduct: AU,
        inReviewQueue: aU = !1
      } = UU;
      const {
        t: zU
      } = (0, KU.P)(), DU = null !== (jU = eU.live) && void 0 !== jU ? jU : eU.draft;
      return (0, fU.jsxs)(wU.c, {
        level: 2,
        surface: "card",
        as: "li",
        className: FU()("CreatorProductRow", {
          CreatorProductRowReviewing: OU && (0, pU.d)(eU)
        }),
        children: [(0, fU.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== DU && (0, fU.jsx)(lU.b, {
            name: DU.icon,
            assets: nU
          }), (0, fU.jsx)(tU, {
            listing: DU,
            sku: eU.sku
          }), (0, fU.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [null !== DU && (0, fU.jsx)(JU.f, {
              kind: eU.kind,
              price: DU.price
            }), (0, fU.jsx)(WU.e, {
              product: eU,
              inReviewQueue: aU
            })]
          }), void 0 !== uU && (0, fU.jsxs)(qU.Z, {
            className: "CreatorProductRowEdit",
            onClick: () => {
              uU(eU.sku)
            },
            children: [(0, fU.jsx)(TU.c, {
              name: "pen"
            }), zU("general:edit")]
          })]
        }), (0, fU.jsx)(WU.i, {
          product: eU
        }), OU && (0, fU.jsx)(HU, {
          product: eU,
          assets: nU,
          withSaleActions: !aU && (void 0 === uU || eU.disabledByDeveloper),
          onProduct: AU
        })]
      })
    }))
  },
  10151: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => wU,
      h: () => qU
    });
    var nU = eU(1527),
      FU = eU(1858),
      OU = eU(1979),
      pU = eU(1468),
      KU = eU(10159),
      TU = eU(1435);

    function wU(UU) {
      let {
        product: jU,
        disabled: eU,
        asDeveloper: FU,
        askStop: wU,
        act: qU
      } = UU;
      const {
        t: uU
      } = (0, nU.P)(), {
        userContext: AU
      } = (0, pU.b)(), lU = "disabled" === jU.status && !jU.disabledByDeveloper;
      return (0, TU.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === jU.status && (0, TU.jsx)(OU.V, {
          disabled: eU,
          padDestructive: !0,
          onClick: wU,
          children: uU("creatorMonetise:stop")
        }), "disabled" === jU.status && (FU || lU) && (0, TU.jsx)(OU.f, {
          disabled: eU,
          onClick: () => {
            qU((0, KU.o)(AU, jU, !0))
          },
          children: uU("creatorMonetise:sellAgain")
        }), FU && lU && (0, TU.jsx)(OU.V, {
          disabled: eU,
          padDestructive: !0,
          onClick: () => {
            qU((0, KU.o)(AU, jU, !1))
          },
          children: uU("creatorMonetise:lockOffSale")
        })]
      })
    }

    function qU(UU) {
      let {
        product: jU,
        saving: eU,
        answer: nU,
        act: OU,
        onKeep: wU
      } = UU;
      const {
        userContext: qU
      } = (0, pU.b)(), {
        confirmText: uU,
        cancelText: AU,
        ...lU
      } = (0, KU.j)(jU);
      return (0, TU.jsx)(FU.j, {
        close: wU,
        disablePressBackgroundToClose: eU,
        className: "CreatorProductEditorStop",
        ...lU,
        confirm: {
          text: uU,
          loading: eU,
          onClick: () => {
            OU((0, KU.o)(qU, jU, !1))
          }
        },
        cancel: {
          text: AU,
          disabled: eU,
          onClick: wU
        },
        footer: nU
      })
    }
  },
  10175: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      i: () => uU,
      j: () => AU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(10177),
      KU = eU(10169),
      TU = eU(1435);

    function wU(UU) {
      let {
        product: jU,
        inReviewQueue: eU
      } = UU;
      const {
        t: nU
      } = (0, OU.P)();
      return (0, TU.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, pU.g)(jU, eU).map((UU => (0, TU.jsx)("span", {
          className: FU()("CreatorProductBadge", `CreatorProductBadge_${UU}`),
          children: nU(`creatorMonetise:badge_${UU}`)
        }, UU)))
      })
    }

    function qU(UU) {
      return "approved" === UU.status ? null === UU.draft ? "creatorMonetise:statusLine_approved" : "creatorMonetise:statusLine_editPending" : "disabled" === UU.status ? UU.disabledByDeveloper ? "creatorMonetise:statusLine_disabledByDeveloper" : "creatorMonetise:statusLine_disabled" : `creatorMonetise:statusLine_${UU.status}`
    }

    function uU(UU) {
      let {
        product: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)();
      return null === jU.rejectionReason ? null : (0, TU.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === jU.rejectionReason ? eU("creatorMonetise:rejectedNoReason") : eU("creatorMonetise:rejectedBecause", {
          reason: jU.rejectionReason
        })
      })
    }

    function AU(UU) {
      let {
        product: jU
      } = UU;
      const {
        t: eU
      } = (0, OU.P)();
      return (0, TU.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, TU.jsx)(wU, {
          product: jU,
          inReviewQueue: !1
        }), (0, TU.jsx)("span", {
          className: "CreatorProductStatusLineText",
          children: eU(qU(jU))
        }), null !== jU.draft && null !== jU.live && (0, TU.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [eU("creatorMonetise:sellingNow", {
            name: jU.live.name
          }), (0, TU.jsx)(KU.f, {
            kind: jU.kind,
            price: jU.live.price
          })]
        }), (0, TU.jsx)(uU, {
          product: jU
        })]
      })
    }
  },
  10159: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      f: () => wU,
      g: () => uU,
      j: () => qU,
      l: () => TU,
      o: () => KU
    });
    var nU = eU(1853),
      FU = eU(9919),
      OU = eU(9899);
    async function pU(UU, jU) {
      try {
        const UU = await jU();
        return "saved" === UU.outcome ? {
          product: UU.product,
          problemKey: null
        } : {
          product: "conflict" === UU.outcome ? UU.product : null,
          problemKey: (0, FU.p)(UU)
        }
      } catch (eU) {
        return console.error(`Failed to ${UU} a creator product`, eU), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function KU(UU, jU, eU) {
      return await pU("turn on or off", (() => (0, OU.m)(UU, {
        schematicId: jU.schematicId,
        sku: jU.sku,
        enabled: eU,
        expectedVersion: jU.version
      })))
    }
    async function TU(UU, jU, eU, nU) {
      return await pU(eU, (() => (0, OU.i)(UU, {
        schematicId: jU.schematicId,
        sku: jU.sku,
        decision: eU,
        reason: nU,
        expectedVersion: jU.version
      })))
    }
    async function wU(UU) {
      var jU, eU;
      const FU = await nU.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (jU = null === (eU = UU.draft) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : UU.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof FU && "submit" === (null === FU || void 0 === FU ? void 0 : FU.type) ? FU.value.trim() : null
    }

    function qU(UU) {
      var jU, eU;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:stopLine_${UU.kind}`,
        textOpts: {
          title: {
            name: null !== (jU = null === (eU = UU.live) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : UU.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function uU(UU) {
      return !0 === await nU.NotificationProvider.showPromptPopup(qU(UU)).getResult()
    }

    function AU(UU) {
      nU.NotificationProvider.showAlertPopup({
        title: UU
      })
    }
  },
  9919: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => KU,
      e: () => wU,
      h: () => OU,
      j: () => lU,
      n: () => AU,
      p: () => WU,
      q: () => qU,
      t: () => aU,
      x: () => JU
    });
    var nU = eU(9913),
      FU = eU(9923);
    const OU = {
        nameMax: nU.o,
        descriptionMax: nU.e,
        productMin: nU.p.product.min.toLocaleString(),
        productMax: nU.p.product.max.toLocaleString(),
        membershipMin: nU.p.membership.min,
        membershipMax: nU.p.membership.max,
        skusMax: nU.l,
        pendingMax: nU.g
      },
      pU = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function KU(UU) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: pU[UU],
        price: String(nU.p[UU].min)
      }
    }

    function TU(UU) {
      var jU;
      return null !== (jU = UU.draft) && void 0 !== jU ? jU : UU.live
    }

    function wU(UU) {
      const jU = TU(UU);
      return null === jU ? {
        ...KU(UU.kind),
        sku: UU.sku
      } : {
        sku: UU.sku,
        name: jU.name,
        description: jU.description,
        icon: jU.icon,
        price: String(jU.price)
      }
    }

    function qU(UU) {
      return UU.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, nU.q).replace(/_+$/, "")
    }

    function uU(UU) {
      const jU = UU.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(jU) ? Number(jU.replace(/[,.']/g, "")) : NaN
    }

    function AU(UU) {
      return {
        name: UU.name.trim(),
        description: UU.description.trim(),
        icon: UU.icon,
        price: uU(UU.price)
      }
    }

    function lU(UU, jU, eU) {
      const OU = {};
      null !== eU && ((0, nU.u)(jU.sku) ? eU.some((UU => UU.sku === jU.sku)) && (OU.sku = "creatorMonetise:skuTaken") : OU.sku = "" === jU.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const pU = jU.name.trim();
      "" === pU ? OU.name = "creatorMonetise:nameMissing" : pU.length > nU.o && (OU.name = "creatorMonetise:nameTooLong"), jU.description.trim().length > nU.e && (OU.description = "creatorMonetise:descriptionTooLong");
      const {
        min: KU,
        max: TU
      } = nU.p[UU], wU = uU(jU.price);
      return wU >= KU && wU <= TU || (OU.price = `creatorMonetise:priceRange_${UU}`), (0, FU.k)(jU.icon) || (OU.icon = "creatorMonetise:iconMissing"), OU
    }

    function JU(UU, jU) {
      const eU = UU && TU(UU);
      if (!eU) return !1;
      const nU = AU(jU);
      return nU.name === eU.name && nU.description === eU.description && nU.icon === eU.icon && nU.price === eU.price
    }

    function WU(UU) {
      switch (UU.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${UU.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", UU), "creatorMonetise:saveFailed"
    }

    function aU(UU, jU) {
      if ("invalid" === UU.outcome) switch (UU.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: UU.problem, key: `creatorMonetise:invalid_${UU.problem}`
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
      return "conflict" === UU.outcome && jU ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: WU(UU)
      }
    }
  },
  9904: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      e: () => FU
    });
    var nU = eU(9913);

    function FU(UU, jU) {
      return UU.some((UU => UU.sku === jU.sku)) ? UU.map((UU => UU.sku === jU.sku ? jU : UU)) : [...UU, jU]
    }

    function OU(UU) {
      return UU.reduce(((UU, jU) => UU + jU.products.filter(nU.d).length), 0)
    }
  },
  10177: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU,
      g: () => FU,
      h: () => pU,
      j: () => TU
    });
    var nU = eU(9913);

    function FU(UU, jU) {
      const eU = [];
      return "disabled" === UU.status ? eU.push(UU.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === UU.status || "pendingReview" === UU.status && !jU) && eU.push(UU.status), null === UU.draft || null === UU.live || jU || eU.push("editPending"), eU
    }

    function OU(UU) {
      return "approved" === UU.status || "disabled" === UU.status
    }

    function pU(UU, jU) {
      return (0, nU.d)(UU) || jU && OU(UU)
    }
    const KU = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function TU(UU) {
      return [...UU].sort(((UU, jU) => {
        const eU = (0, nU.d)(UU) ? 0 : 1,
          FU = (0, nU.d)(jU) ? 0 : 1;
        return KU[UU.status] - KU[jU.status] || eU - FU
      }))
    }
  },
  9899: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => uU,
      f: () => AU,
      i: () => qU,
      m: () => wU,
      n: () => TU,
      o: () => lU,
      p: () => JU
    });
    var nU = eU(70),
      FU = eU(2020),
      OU = eU(1468),
      pU = eU(9728),
      KU = eU(9904);
    async function TU(UU, jU) {
      return await FU.e.makeSocialApiRequest("/social/creator-products/upsert", UU, jU)
    }
    async function wU(UU, jU) {
      return await FU.e.makeSocialApiRequest("/social/creator-products/set-enabled", UU, jU)
    }
    async function qU(UU, jU) {
      return await FU.e.makeSocialApiRequest("/social/creator-products/review", UU, jU)
    }
    async function uU(UU, jU) {
      const eU = await FU.e.makeSocialApiRequest("/social/creator-products/review-queue", UU, {
        cursor: jU
      }, {
        retries: 2
      });
      if ("ok" !== eU.outcome) throw new Error(`Creator product review queue answered ${eU.outcome}`);
      return {
        items: eU.items,
        cursor: eU.cursor
      }
    }
    async function AU(UU, jU) {
      return await FU.e.makeSocialApiRequest("/social/creator-sales/summary", UU, {
        schematicId: jU
      }, {
        retries: 2
      })
    }

    function lU(UU) {
      const {
        userContext: jU,
        isUserContextUpdating: eU
      } = (0, OU.b)(), [TU, wU] = (0, pU.h)((async () => await async function(UU, jU) {
        const eU = await FU.e.makeSocialApiRequest("/social/creator-products/list", UU, {
          schematicId: jU
        }, {
          retries: 2
        });
        if ("ok" !== eU.outcome) throw new Error(`Creator products answered ${eU.outcome}`);
        return {
          schematicId: jU,
          ownerDbId: eU.ownerDbId,
          products: eU.products
        }
      }(jU, UU)), [jU, UU], !eU, "Failed to load creator products", {
        keepOnReload: jU => jU.schematicId === UU
      });
      return {
        state: TU,
        onProduct: (0, nU.useCallback)((UU => {
          wU((jU => ({
            ...jU,
            products: (0, KU.e)(jU.products, UU)
          })))
        }), [wU])
      }
    }

    function JU(UU, jU) {
      const {
        userContext: eU,
        isUserContextUpdating: TU
      } = (0, OU.b)(), [wU, qU] = (0, pU.h)((async () => await async function(UU, jU) {
        const eU = await FU.e.makeSocialApiRequest("/social/creator-products/games", UU, void 0 === jU ? {} : {
          ownerDbId: jU
        }, {
          retries: 2
        });
        if ("ok" !== eU.outcome) throw new Error(`Creator product games answered ${eU.outcome}`);
        return eU.games
      }(eU, UU)), [eU, UU], jU && !TU, "Failed to load creator products");
      return {
        state: wU,
        onProduct: (0, nU.useCallback)((UU => {
          qU((jU => jU.map((jU => jU.schematicId !== UU.schematicId ? jU : {
            ...jU,
            products: (0, KU.e)(jU.products, UU)
          }))))
        }), [qU])
      }
    }
  },
  10146: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      h: () => OU,
      i: () => KU
    });
    var nU = eU(1383),
      FU = eU(2069);

    function OU(UU) {
      return (0, FU.q)((0, nU.d)(UU), "monetise")
    }

    function pU(UU) {
      return `${FU.v.monetise}/${encodeURIComponent(UU)}`
    }
    const KU = "/docs/how-to-monetise-your-game"
  },
  7990: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = eU(70);
    let FU = null;

    function OU() {
      const [UU, jU] = (0, nU.useState)(null);
      return (0, nU.useEffect)((() => {
        let UU = !1;
        return FU ??= Promise.all([eU.e(104), eU.e(105), eU.e(107), eU.e(106), eU.e(108), eU.e(103), eU.e(178), eU.e(40), eU.e(181)]).then((() => eU(43080))), FU.then((eU => {
          UU || jU(eU)
        }), (UU => {
          console.error("Could not load the default textures", UU), FU = null
        })), () => {
          UU = !0
        }
      }), []), UU
    }
  },
  9933: (UU, jU, eU) => {
    function nU(UU) {
      let jU = OU[UU];
      const eU = UU.split(" ");
      if (eU.splice(eU.length - 2, 2), eU.length > 0) {
        const UU = eU.join(" "),
          nU = FU[UU];
        nU && (jU = nU)
      }
      return jU
    }
    eU.d(jU, {
      d: () => OU,
      e: () => nU
    });
    const FU = {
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
      OU = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10123: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU
    });
    const nU = {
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
  9923: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => JU,
      h: () => WU,
      j: () => uU,
      k: () => AU
    });
    var nU = eU(9931),
      FU = eU(9937),
      OU = eU(9933),
      pU = eU(144);
    const KU = new Set(["Air", "Unloaded", "temp"]),
      TU = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      wU = new Set(nU.e);

    function qU(UU) {
      var jU;
      return !KU.has(UU) && !TU.test(UU) && (null === (jU = (0, pU.c)(FU.q, UU)) || void 0 === jU ? void 0 : jU.name) === UU
    }

    function uU(UU) {
      return wU.has(UU)
    }

    function AU(UU) {
      return qU(UU) || uU(UU)
    }
    let lU = null;

    function JU() {
      return lU ??= Object.keys(FU.q).filter(qU).sort(((UU, jU) => Number(void 0 === FU.q[UU].type) - Number(void 0 === FU.q[jU].type))), lU
    }

    function WU(UU) {
      var jU, eU;
      return ("GrayscaleArmour" === (null === (jU = (0, pU.c)(FU.q, UU)) || void 0 === jU ? void 0 : jU.type) || Object.hasOwn(OU.d, UU)) && null !== (eU = (0, OU.e)(UU)) && void 0 !== eU ? eU : null
    }
  },
  9913: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => AU,
      e: () => KU,
      g: () => uU,
      k: () => wU,
      l: () => qU,
      o: () => pU,
      p: () => TU,
      q: () => nU,
      u: () => OU
    });
    const nU = 32,
      FU = new RegExp(`^[a-z0-9_]{1,${nU}}$`);

    function OU(UU) {
      return "string" === typeof UU && FU.test(UU)
    }
    const pU = 40,
      KU = 200,
      TU = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      wU = {
        product: 30,
        membership: 5
      },
      qU = 100,
      uU = 20;

    function AU(UU) {
      return void 0 !== UU.draft && null !== UU.draft && "rejected" !== UU.status
    }
  },
  9931: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      e: () => FU
    });
    const nU = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      FU = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  10072: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      d: () => OU
    });
    var nU = eU(9986);
    const FU = "Air",
      OU = Object.freeze(new nU.f(FU, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9894: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);