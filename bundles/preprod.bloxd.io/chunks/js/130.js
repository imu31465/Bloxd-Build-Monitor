export const id = 130;
export const ids = [130];
export const modules = {
  9523: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    MO(9531);
    var TO = MO(1489),
      SO = MO(2248),
      HO = MO(1386);
    const IO = "help@bloxd.io";

    function uO(OO, DO, MO) {
      return "deletionPending" === MO.reason ? OO("creatorMonetise:heldDeletionPending") : null === MO.until ? OO("creatorMonetise:heldBanned") : OO("creatorMonetise:heldBannedUntil", {
        date: (0, TO.g)(DO, "creatorMonetise:heldBannedUntil", MO.until, {
          dateStyle: "medium"
        })
      })
    }

    function kO(OO) {
      let {
        status: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: kO
      } = (0, TO.E)();
      if (null === DO.revokedAt && null !== DO.hold) return (0, HO.jsx)("div", {
        className: "StudioPageMessage",
        children: uO(MO, kO.code, DO.hold)
      });
      null === DO.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", DO.dbId);
      const [aO, QO] = (0, SO.e)(MO, "creatorMonetise:revokedLine", "email");
      return (0, HO.jsxs)("div", {
        className: "StudioPageMessage",
        children: [aO, (0, HO.jsx)("a", {
          className: "StudioMonetiseLink",
          href: `mailto:${IO}`,
          children: IO
        }), QO]
      })
    }
  },
  9790: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(63),
      SO = MO(9552),
      HO = MO(1844),
      IO = MO(2765),
      uO = MO(1386);
    const kO = (0, TO.memo)((function(OO) {
      var DO;
      let {
        name: MO,
        assets: kO
      } = OO;
      const aO = (0, SO.h)(MO),
        QO = aO ? null : null !== (DO = null === kO || void 0 === kO ? void 0 : kO.getItemIconUrl(MO)) && void 0 !== DO ? DO : null,
        LO = (0, SO.g)(MO),
        [gO, zO] = (0, TO.useState)(null),
        EO = null !== QO && QO !== gO ? QO : null,
        PO = () => {
          console.warn(`Creator product icon: could not load ${MO}'s texture`), zO(EO)
        };
      return (0, uO.jsxs)("span", {
        className: "CreatorProductIcon",
        children: [aO && (0, uO.jsx)(HO.b, {
          name: MO
        }), null !== EO && null !== LO && (0, uO.jsx)(IO.c, {
          url: EO,
          colour: `rgb(${LO.join(", ")})`,
          alt: "",
          onError: PO
        }), null !== EO && null === LO && (0, uO.jsx)("img", {
          src: EO,
          alt: "",
          loading: "lazy",
          onError: PO
        })]
      })
    }))
  },
  9796: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO,
      c: () => IO
    });
    var TO = MO(4203),
      SO = MO(1386);

    function HO(OO) {
      let {
        kind: DO
      } = OO;
      return "product" === DO ? (0, SO.jsx)(TO.k, {}) : (0, SO.jsx)(TO.f, {})
    }

    function IO(OO) {
      let {
        kind: DO,
        price: MO
      } = OO;
      return (0, SO.jsxs)("span", {
        className: "CreatorProductPrice",
        children: [(0, SO.jsx)(HO, {
          kind: DO
        }), MO.toLocaleString()]
      })
    }
  },
  9777: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => ZO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(9543),
      uO = MO(1489),
      kO = MO(1844),
      aO = MO(1564),
      QO = MO(1940),
      LO = MO(1410),
      gO = MO(9779),
      zO = MO(9790),
      EO = MO(9796),
      PO = MO(9802),
      xO = MO(9782),
      XO = MO(9810),
      pO = MO(1386);

    function wO(OO) {
      var DO;
      let {
        listing: MO,
        sku: TO
      } = OO;
      const {
        t: SO
      } = (0, uO.E)();
      return (0, pO.jsxs)("div", {
        className: "CreatorProductRowText",
        children: [(0, pO.jsx)("div", {
          className: "CreatorProductRowName",
          children: null !== (DO = null === MO || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : TO
        }), null !== MO && "" !== MO.description && (0, pO.jsx)("div", {
          className: "CreatorProductRowDescription",
          children: MO.description
        }), (0, pO.jsx)("div", {
          className: "CreatorProductRowSku",
          children: SO("creatorMonetise:skuShort", {
            sku: TO
          })
        })]
      })
    }

    function CO(OO) {
      let {
        product: DO,
        assets: MO,
        withSaleActions: TO,
        onProduct: SO
      } = OO;
      const {
        t: aO
      } = (0, uO.E)(), {
        userContext: PO
      } = (0, LO.d)(), [CO, ZO] = (0, HO.useState)(!1), [KO, UO] = (0, HO.useState)(!1);
      if (!(0, XO.i)(DO, TO)) return null;
      const sO = TO && (0, XO.d)(DO),
        AO = (0, IO.c)(DO),
        RO = OO => {
          ZO(!0), OO.then((OO => {
            let {
              product: DO,
              problemKey: MO
            } = OO;
            ZO(!1), null !== DO && SO(DO), null !== MO && (0, xO.e)(MO)
          }))
        };
      return (0, pO.jsxs)("div", {
        className: "CreatorProductDev",
        children: [null !== DO.draft && null !== DO.live && (0, pO.jsxs)("div", {
          className: "CreatorProductDevChange",
          children: [(0, pO.jsx)("span", {
            className: "CreatorProductDevChangeLabel",
            children: aO("creatorMonetise:devChange")
          }), (0, pO.jsx)(zO.b, {
            name: DO.draft.icon,
            assets: MO
          }), (0, pO.jsx)(wO, {
            listing: DO.draft,
            sku: DO.sku
          }), (0, pO.jsx)(EO.c, {
            kind: DO.kind,
            price: DO.draft.price
          })]
        }), AO && (0, pO.jsxs)("div", {
          className: "CreatorProductDevButtons",
          children: [(0, pO.jsxs)(QO.m, {
            loading: CO,
            disabled: KO,
            onClick: () => {
              RO((0, xO.r)(PO, DO, "approve"))
            },
            children: [(0, pO.jsx)(kO.b, {
              name: "check"
            }), aO("creatorMonetise:approve")]
          }), (0, pO.jsxs)(QO.R, {
            disabled: CO || KO,
            onClick: () => {
              UO(!0), (0, xO.g)(DO).then((OO => {
                UO(!1), null !== OO && RO((0, xO.r)(PO, DO, "reject", OO))
              }))
            },
            children: [(0, pO.jsx)(kO.b, {
              name: "xmark"
            }), aO("creatorMonetise:reject")]
          })]
        }), sO && (0, pO.jsx)(gO.d, {
          product: DO,
          disabled: CO || KO,
          asDeveloper: !0,
          askStop: () => {
            UO(!0), (0, xO.k)(DO).then((OO => {
              UO(!1), OO && RO((0, xO.u)(PO, DO, !1))
            }))
          },
          act: RO
        })]
      })
    }
    const ZO = (0, HO.memo)((function(OO) {
      var DO;
      let {
        product: MO,
        assets: TO,
        isDeveloper: HO,
        onEdit: LO,
        onProduct: gO,
        inReviewQueue: xO = !1
      } = OO;
      const {
        t: XO
      } = (0, uO.E)(), ZO = null !== (DO = MO.live) && void 0 !== DO ? DO : MO.draft;
      return (0, pO.jsxs)(aO.b, {
        level: 2,
        surface: "card",
        as: "li",
        className: SO()("CreatorProductRow", {
          CreatorProductRowReviewing: HO && (0, IO.c)(MO)
        }),
        children: [(0, pO.jsxs)("div", {
          className: "CreatorProductRowMain",
          children: [null !== ZO && (0, pO.jsx)(zO.b, {
            name: ZO.icon,
            assets: TO
          }), (0, pO.jsx)(wO, {
            listing: ZO,
            sku: MO.sku
          }), (0, pO.jsxs)("div", {
            className: "CreatorProductRowSide",
            children: [null !== ZO && (0, pO.jsx)(EO.c, {
              kind: MO.kind,
              price: ZO.price
            }), (0, pO.jsx)(PO.d, {
              product: MO,
              inReviewQueue: xO
            })]
          }), void 0 !== LO && (0, pO.jsxs)(QO.X, {
            className: "CreatorProductRowEdit",
            onClick: () => {
              LO(MO.sku)
            },
            children: [(0, pO.jsx)(kO.b, {
              name: "pen"
            }), XO("general:edit")]
          })]
        }), (0, pO.jsx)(PO.h, {
          product: MO
        }), HO && (0, pO.jsx)(CO, {
          product: MO,
          assets: TO,
          withSaleActions: !xO && (void 0 === LO || MO.disabledByDeveloper),
          onProduct: gO
        })]
      })
    }))
  },
  9779: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      h: () => QO
    });
    var TO = MO(1489),
      SO = MO(1809),
      HO = MO(1940),
      IO = MO(1410),
      uO = MO(9782),
      kO = MO(1386);

    function aO(OO) {
      let {
        product: DO,
        disabled: MO,
        asDeveloper: SO,
        askStop: aO,
        act: QO
      } = OO;
      const {
        t: LO
      } = (0, TO.E)(), {
        userContext: gO
      } = (0, IO.d)(), zO = "disabled" === DO.status && !DO.disabledByDeveloper;
      return (0, kO.jsxs)("div", {
        className: "CreatorProductSaleActions",
        children: ["approved" === DO.status && (0, kO.jsx)(HO.U, {
          disabled: MO,
          padDestructive: !0,
          onClick: aO,
          children: LO("creatorMonetise:stop")
        }), "disabled" === DO.status && (SO || zO) && (0, kO.jsx)(HO.f, {
          disabled: MO,
          onClick: () => {
            QO((0, uO.u)(gO, DO, !0))
          },
          children: LO("creatorMonetise:sellAgain")
        }), SO && zO && (0, kO.jsx)(HO.U, {
          disabled: MO,
          padDestructive: !0,
          onClick: () => {
            QO((0, uO.u)(gO, DO, !1))
          },
          children: LO("creatorMonetise:lockOffSale")
        })]
      })
    }

    function QO(OO) {
      let {
        product: DO,
        saving: MO,
        answer: TO,
        act: HO,
        onKeep: aO
      } = OO;
      const {
        userContext: QO
      } = (0, IO.d)(), {
        confirmText: LO,
        cancelText: gO,
        ...zO
      } = (0, uO.n)(DO);
      return (0, kO.jsx)(SO.g, {
        close: aO,
        disablePressBackgroundToClose: MO,
        className: "CreatorProductEditorStop",
        ...zO,
        confirm: {
          text: LO,
          loading: MO,
          onClick: () => {
            HO((0, uO.u)(QO, DO, !1))
          }
        },
        cancel: {
          text: gO,
          disabled: MO,
          onClick: aO
        },
        footer: TO
      })
    }
  },
  9802: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => aO,
      h: () => LO,
      j: () => gO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(9810),
      uO = MO(9796),
      kO = MO(1386);

    function aO(OO) {
      let {
        product: DO,
        inReviewQueue: MO
      } = OO;
      const {
        t: TO
      } = (0, HO.E)();
      return (0, kO.jsx)("span", {
        className: "CreatorProductBadges",
        children: (0, IO.g)(DO, MO).map((OO => (0, kO.jsx)("span", {
          className: SO()("CreatorProductBadge", `CreatorProductBadge_${OO}`),
          children: TO(`creatorMonetise:badge_${OO}`)
        }, OO)))
      })
    }

    function QO(OO) {
      return "approved" === OO.status ? null === OO.draft ? "creatorMonetise:statusLine_approved" : "creatorMonetise:statusLine_editPending" : "disabled" === OO.status ? OO.disabledByDeveloper ? "creatorMonetise:statusLine_disabledByDeveloper" : "creatorMonetise:statusLine_disabled" : `creatorMonetise:statusLine_${OO.status}`
    }

    function LO(OO) {
      let {
        product: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)();
      return null === DO.rejectionReason ? null : (0, kO.jsx)("div", {
        className: "CreatorProductRejection",
        children: "" === DO.rejectionReason ? MO("creatorMonetise:rejectedNoReason") : MO("creatorMonetise:rejectedBecause", {
          reason: DO.rejectionReason
        })
      })
    }

    function gO(OO) {
      let {
        product: DO
      } = OO;
      const {
        t: MO
      } = (0, HO.E)();
      return (0, kO.jsxs)("div", {
        className: "CreatorProductStatusLine",
        children: [(0, kO.jsx)(aO, {
          product: DO,
          inReviewQueue: !1
        }), (0, kO.jsx)("span", {
          className: "CreatorProductStatusLineText",
          children: MO(QO(DO))
        }), null !== DO.draft && null !== DO.live && (0, kO.jsxs)("span", {
          className: "CreatorProductStatusLineLive",
          children: [MO("creatorMonetise:sellingNow", {
            name: DO.live.name
          }), (0, kO.jsx)(uO.c, {
            kind: DO.kind,
            price: DO.live.price
          })]
        }), (0, kO.jsx)(LO, {
          product: DO
        })]
      })
    }
  },
  9782: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO,
      g: () => aO,
      k: () => LO,
      n: () => QO,
      r: () => kO,
      u: () => uO
    });
    var TO = MO(1804),
      SO = MO(9545),
      HO = MO(9533);
    async function IO(OO, DO) {
      try {
        const OO = await DO();
        return "saved" === OO.outcome ? {
          product: OO.product,
          problemKey: null
        } : {
          product: "conflict" === OO.outcome ? OO.product : null,
          problemKey: (0, SO.k)(OO)
        }
      } catch (MO) {
        return console.error(`Failed to ${OO} a creator product`, MO), {
          product: null,
          problemKey: "creatorMonetise:saveFailed"
        }
      }
    }
    async function uO(OO, DO, MO) {
      return await IO("turn on or off", (() => (0, HO.j)(OO, {
        schematicId: DO.schematicId,
        sku: DO.sku,
        enabled: MO,
        expectedVersion: DO.version
      })))
    }
    async function kO(OO, DO, MO, TO) {
      return await IO(MO, (() => (0, HO.g)(OO, {
        schematicId: DO.schematicId,
        sku: DO.sku,
        decision: MO,
        reason: TO,
        expectedVersion: DO.version
      })))
    }
    async function aO(OO) {
      var DO, MO;
      const SO = await TO.NotificationProvider.showInputPopup({
        title: "creatorMonetise:rejectTitle",
        subtitle: "creatorMonetise:rejectLine",
        textOpts: {
          title: {
            name: null !== (DO = null === (MO = OO.draft) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : OO.sku
          }
        },
        maxLength: 500,
        multiline: !0,
        submitText: "creatorMonetise:reject",
        secondaryButtonText: "general:cancel",
        tone: "destructive",
        disableExitButton: !0
      }).getResult();
      return "object" === typeof SO && "submit" === (null === SO || void 0 === SO ? void 0 : SO.type) ? SO.value.trim() : null
    }

    function QO(OO) {
      var DO, MO;
      return {
        title: "creatorMonetise:stopTitle",
        subtitle: `creatorMonetise:stopLine_${OO.kind}`,
        textOpts: {
          title: {
            name: null !== (DO = null === (MO = OO.live) || void 0 === MO ? void 0 : MO.name) && void 0 !== DO ? DO : OO.sku
          }
        },
        confirmText: "creatorMonetise:stop",
        cancelText: "creatorMonetise:keepSelling",
        tone: "destructive"
      }
    }
    async function LO(OO) {
      return !0 === await TO.NotificationProvider.showPromptPopup(QO(OO)).getResult()
    }

    function gO(OO) {
      TO.NotificationProvider.showAlertPopup({
        title: OO
      })
    }
  },
  9545: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => aO,
      e: () => HO,
      g: () => zO,
      h: () => gO,
      k: () => PO,
      o: () => QO,
      s: () => xO,
      w: () => EO,
      z: () => uO
    });
    var TO = MO(9543),
      SO = MO(9552);
    const HO = {
        nameMax: TO.k,
        descriptionMax: TO.d,
        productMin: TO.n.product.min.toLocaleString(),
        productMax: TO.n.product.max.toLocaleString(),
        membershipMin: TO.n.membership.min,
        membershipMax: TO.n.membership.max,
        skusMax: TO.j,
        pendingMax: TO.g
      },
      IO = {
        product: "Gold Coin",
        membership: "Gold Trophy"
      };

    function uO(OO) {
      return {
        sku: "",
        name: "",
        description: "",
        icon: IO[OO],
        price: String(TO.n[OO].min)
      }
    }

    function kO(OO) {
      var DO;
      return null !== (DO = OO.draft) && void 0 !== DO ? DO : OO.live
    }

    function aO(OO) {
      const DO = kO(OO);
      return null === DO ? {
        ...uO(OO.kind),
        sku: OO.sku
      } : {
        sku: OO.sku,
        name: DO.name,
        description: DO.description,
        icon: DO.icon,
        price: String(DO.price)
      }
    }

    function QO(OO) {
      return OO.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, TO.o).replace(/_+$/, "")
    }

    function LO(OO) {
      const DO = OO.replace(/\s/g, "");
      return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(DO) ? Number(DO.replace(/[,.']/g, "")) : NaN
    }

    function gO(OO) {
      return {
        name: OO.name.trim(),
        description: OO.description.trim(),
        icon: OO.icon,
        price: LO(OO.price)
      }
    }

    function zO(OO, DO, MO) {
      const HO = {};
      null !== MO && ((0, TO.r)(DO.sku) ? MO.some((OO => OO.sku === DO.sku)) && (HO.sku = "creatorMonetise:skuTaken") : HO.sku = "" === DO.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
      const IO = DO.name.trim();
      "" === IO ? HO.name = "creatorMonetise:nameMissing" : IO.length > TO.k && (HO.name = "creatorMonetise:nameTooLong"), DO.description.trim().length > TO.d && (HO.description = "creatorMonetise:descriptionTooLong");
      const {
        min: uO,
        max: kO
      } = TO.n[OO], aO = LO(DO.price);
      return aO >= uO && aO <= kO || (HO.price = `creatorMonetise:priceRange_${OO}`), (0, SO.j)(DO.icon) || (HO.icon = "creatorMonetise:iconMissing"), HO
    }

    function EO(OO, DO) {
      const MO = OO && kO(OO);
      if (!MO) return !1;
      const TO = gO(DO);
      return TO.name === MO.name && TO.description === MO.description && TO.icon === MO.icon && TO.price === MO.price
    }

    function PO(OO) {
      switch (OO.outcome) {
        case "conflict":
          return "creatorMonetise:saveConflict";
        case "limit":
          return `creatorMonetise:limit_${OO.limit}`;
        case "notAllowed":
          return "creatorMonetise:saveNotAllowed";
        case "failed":
          return "creatorMonetise:saveFailed"
      }
      return console.warn("Unknown creator product write outcome", OO), "creatorMonetise:saveFailed"
    }

    function xO(OO, DO) {
      if ("invalid" === OO.outcome) switch (OO.problem) {
        case "name":
        case "description":
        case "price":
        case "icon":
        case "sku":
          return {
            field: OO.problem, key: `creatorMonetise:invalid_${OO.problem}`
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
      return "conflict" === OO.outcome && DO ? {
        field: "sku",
        key: "creatorMonetise:skuTaken"
      } : {
        field: null,
        key: PO(OO)
      }
    }
  },
  9539: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      g: () => SO
    });
    var TO = MO(9543);

    function SO(OO, DO) {
      return OO.some((OO => OO.sku === DO.sku)) ? OO.map((OO => OO.sku === DO.sku ? DO : OO)) : [...OO, DO]
    }

    function HO(OO) {
      return OO.reduce(((OO, DO) => OO + DO.products.filter(TO.c).length), 0)
    }
  },
  9810: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => HO,
      g: () => SO,
      i: () => IO,
      j: () => kO
    });
    var TO = MO(9543);

    function SO(OO, DO) {
      const MO = [];
      return "disabled" === OO.status ? MO.push(OO.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === OO.status || "pendingReview" === OO.status && !DO) && MO.push(OO.status), null === OO.draft || null === OO.live || DO || MO.push("editPending"), MO
    }

    function HO(OO) {
      return "approved" === OO.status || "disabled" === OO.status
    }

    function IO(OO, DO) {
      return (0, TO.c)(OO) || DO && HO(OO)
    }
    const uO = {
      rejected: 0,
      pendingReview: 1,
      approved: 2,
      disabled: 3
    };

    function kO(OO) {
      return [...OO].sort(((OO, DO) => {
        const MO = (0, TO.c)(OO) ? 0 : 1,
          SO = (0, TO.c)(DO) ? 0 : 1;
        return uO[OO.status] - uO[DO.status] || MO - SO
      }))
    }
  },
  9533: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => LO,
      d: () => gO,
      g: () => QO,
      j: () => aO,
      k: () => kO,
      n: () => zO,
      q: () => EO
    });
    var TO = MO(63),
      SO = MO(1989),
      HO = MO(1410),
      IO = MO(9398),
      uO = MO(9539);
    async function kO(OO, DO) {
      return await SO.d.makeSocialApiRequest("/social/creator-products/upsert", OO, DO)
    }
    async function aO(OO, DO) {
      return await SO.d.makeSocialApiRequest("/social/creator-products/set-enabled", OO, DO)
    }
    async function QO(OO, DO) {
      return await SO.d.makeSocialApiRequest("/social/creator-products/review", OO, DO)
    }
    async function LO(OO, DO) {
      const MO = await SO.d.makeSocialApiRequest("/social/creator-products/review-queue", OO, {
        cursor: DO
      }, {
        retries: 2
      });
      if ("ok" !== MO.outcome) throw new Error(`Creator product review queue answered ${MO.outcome}`);
      return {
        items: MO.items,
        cursor: MO.cursor
      }
    }
    async function gO(OO, DO) {
      return await SO.d.makeSocialApiRequest("/social/creator-sales/summary", OO, {
        schematicId: DO
      }, {
        retries: 2
      })
    }

    function zO(OO) {
      const {
        userContext: DO,
        isUserContextUpdating: MO
      } = (0, HO.d)(), [kO, aO] = (0, IO.h)((async () => await async function(OO, DO) {
        const MO = await SO.d.makeSocialApiRequest("/social/creator-products/list", OO, {
          schematicId: DO
        }, {
          retries: 2
        });
        if ("ok" !== MO.outcome) throw new Error(`Creator products answered ${MO.outcome}`);
        return {
          schematicId: DO,
          ownerDbId: MO.ownerDbId,
          products: MO.products
        }
      }(DO, OO)), [DO, OO], !MO, "Failed to load creator products", {
        keepOnReload: DO => DO.schematicId === OO
      });
      return {
        state: kO,
        onProduct: (0, TO.useCallback)((OO => {
          aO((DO => ({
            ...DO,
            products: (0, uO.g)(DO.products, OO)
          })))
        }), [aO])
      }
    }

    function EO(OO, DO) {
      const {
        userContext: MO,
        isUserContextUpdating: kO
      } = (0, HO.d)(), [aO, QO] = (0, IO.h)((async () => await async function(OO, DO) {
        const MO = await SO.d.makeSocialApiRequest("/social/creator-products/games", OO, void 0 === DO ? {} : {
          ownerDbId: DO
        }, {
          retries: 2
        });
        if ("ok" !== MO.outcome) throw new Error(`Creator product games answered ${MO.outcome}`);
        return MO.games
      }(MO, OO)), [MO, OO], DO && !kO, "Failed to load creator products");
      return {
        state: aO,
        onProduct: (0, TO.useCallback)((OO => {
          QO((DO => DO.map((DO => DO.schematicId !== OO.schematicId ? DO : {
            ...DO,
            products: (0, uO.g)(DO.products, OO)
          }))))
        }), [QO])
      }
    }
  },
  9770: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      d: () => HO,
      e: () => uO
    });
    var TO = MO(1309),
      SO = MO(2028);

    function HO(OO) {
      return (0, SO.r)((0, TO.e)(OO), "monetise")
    }

    function IO(OO) {
      return `${SO.v.monetise}/${encodeURIComponent(OO)}`
    }
    const uO = "/docs/how-to-monetise-your-game"
  },
  7753: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(63);
    let SO = null;

    function HO() {
      const [OO, DO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        let OO = !1;
        return SO ??= Promise.all([MO.e(104), MO.e(105), MO.e(107), MO.e(106), MO.e(108), MO.e(103), MO.e(178), MO.e(40), MO.e(181)]).then((() => MO(42724))), SO.then((MO => {
          OO || DO(MO)
        }), (OO => {
          console.error("Could not load the default textures", OO), SO = null
        })), () => {
          OO = !0
        }
      }), []), OO
    }
  },
  9569: (OO, DO, MO) => {
    function TO(OO) {
      let DO = HO[OO];
      const MO = OO.split(" ");
      if (MO.splice(MO.length - 2, 2), MO.length > 0) {
        const OO = MO.join(" "),
          TO = SO[OO];
        TO && (DO = TO)
      }
      return DO
    }
    MO.d(DO, {
      d: () => HO,
      f: () => TO
    });
    const SO = {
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
      HO = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  9758: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
  9552: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => EO,
      g: () => PO,
      h: () => LO,
      j: () => gO
    });
    var TO = MO(9561),
      SO = MO(9572),
      HO = MO(9569),
      IO = MO(115);
    const uO = new Set(["Air", "Unloaded", "temp"]),
      kO = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      aO = new Set(TO.c);

    function QO(OO) {
      var DO;
      return !uO.has(OO) && !kO.test(OO) && (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.name) === OO
    }

    function LO(OO) {
      return aO.has(OO)
    }

    function gO(OO) {
      return QO(OO) || LO(OO)
    }
    let zO = null;

    function EO() {
      return zO ??= Object.keys(SO.l).filter(QO).sort(((OO, DO) => Number(void 0 === SO.l[OO].type) - Number(void 0 === SO.l[DO].type))), zO
    }

    function PO(OO) {
      var DO, MO;
      return ("GrayscaleArmour" === (null === (DO = (0, IO.e)(SO.l, OO)) || void 0 === DO ? void 0 : DO.type) || Object.hasOwn(HO.d, OO)) && null !== (MO = (0, HO.f)(OO)) && void 0 !== MO ? MO : null
    }
  },
  9543: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => gO,
      d: () => uO,
      g: () => LO,
      h: () => aO,
      j: () => QO,
      k: () => IO,
      n: () => kO,
      o: () => TO,
      r: () => HO
    });
    const TO = 32,
      SO = new RegExp(`^[a-z0-9_]{1,${TO}}$`);

    function HO(OO) {
      return "string" === typeof OO && SO.test(OO)
    }
    const IO = 40,
      uO = 200,
      kO = {
        product: {
          min: 250,
          max: 1e4
        },
        membership: {
          min: 1,
          max: 10
        }
      },
      aO = {
        product: 30,
        membership: 5
      },
      QO = 100,
      LO = 20;

    function gO(OO) {
      return void 0 !== OO.draft && null !== OO.draft && "rejected" !== OO.status
    }
  },
  9561: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => TO,
      c: () => SO
    });
    const TO = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "minus", "minus-square", "mitten", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      SO = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "minus", "mitten", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wifi", "wrench", "x", "xmark"]
  },
  9713: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => SO,
      h: () => HO
    });
    var TO = MO(9620);
    const SO = "Air",
      HO = Object.freeze(new TO.h(SO, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  9531: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);