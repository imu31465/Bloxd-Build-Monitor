export const id = 259;
export const ids = [259];
export const modules = {
  43714: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => zD
    });
    MO(7846), MO(9531), MO(9512);
    var TO = MO(63),
      SO = MO(1489),
      HO = MO(7753),
      IO = MO(1844),
      uO = MO(1951),
      kO = MO(2005),
      aO = MO(1940),
      QO = MO(2028),
      LO = MO(9523),
      gO = MO(7836),
      zO = MO(9543),
      EO = MO(1564),
      PO = MO(1809),
      xO = MO(1410),
      XO = MO(1348),
      pO = MO.n(XO),
      wO = MO(9552),
      CO = MO(4987),
      ZO = MO(2236),
      KO = MO(13092),
      UO = MO(9790),
      sO = MO(9561);
    const AO = 120;

    function RO(OO) {
      return OO.replace(/-/g, " ")
    }

    function jO(OO, DO) {
      const MO = [
        [],
        [],
        []
      ];
      for (const TO of OO) {
        const OO = RO(TO.toLowerCase()),
          SO = OO.indexOf(DO); - 1 !== SO && MO[OO === DO ? 0 : 0 === SO || " " === OO[SO - 1] ? 1 : 2].push(TO)
      }
      return MO
    }
    var eO = MO(1386);
    const yO = 40,
      iO = (0, TO.memo)((function(OO) {
        let {
          name: DO,
          assets: MO,
          picked: TO,
          onPick: SO
        } = OO;
        const HO = (0, wO.h)(DO) ? RO(DO) : DO;
        return (0, eO.jsx)("button", {
          type: "button",
          className: pO()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: TO
          }),
          title: HO,
          "aria-label": HO,
          "aria-pressed": TO,
          onClick: () => {
            SO(DO)
          },
          children: (0, eO.jsx)(UO.b, {
            name: DO,
            assets: MO
          })
        })
      }));

    function YO(OO) {
      let {
        names: DO,
        assets: MO,
        picked: TO,
        onPick: SO
      } = OO;
      const HO = (0, KO.e)();
      return (0, eO.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (HO ? DO : DO.slice(0, yO)).map((OO => (0, eO.jsx)(iO, {
          name: OO,
          assets: MO,
          picked: OO === TO,
          onPick: SO
        }, OO)))
      })
    }

    function WO(OO) {
      let {
        picked: DO,
        assets: MO,
        onPick: HO
      } = OO;
      const {
        t: IO
      } = (0, SO.E)(), [uO, kO] = (0, TO.useState)((() => (0, wO.h)(DO) ? "symbols" : "items")), [aO, QO] = (0, TO.useState)(""), LO = function(OO) {
        return RO(OO.toLowerCase()).replace(/\s+/g, " ").trim()
      }(aO), gO = "" !== LO, {
        shown: zO,
        total: EO
      } = (0, TO.useMemo)((() => function(OO, DO) {
        if ("" === DO) {
          const DO = "items" === OO ? (0, wO.c)() : sO.c;
          return {
            shown: "items" === OO ? DO.slice(0, AO) : DO,
            total: DO.length
          }
        }
        const MO = jO((0, wO.c)(), DO),
          TO = jO(sO.c, DO),
          SO = [];
        let HO = AO;
        for (let IO = 0; IO < MO.length; IO++) {
          const OO = MO[IO].slice(0, HO);
          HO -= OO.length, SO.push(...TO[IO], ...OO)
        }
        return {
          shown: SO,
          total: MO.flat().length + TO.flat().length
        }
      }(uO, LO)), [uO, LO]), PO = (0, TO.useMemo)((() => [{
        value: "items",
        label: IO("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: IO("creatorMonetise:iconKind_symbols")
      }]), [IO]);
      return (0, eO.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, eO.jsx)(ZO.b, {
          className: "CreatorProductIconSearch",
          placeholderText: IO("creatorMonetise:iconSearch"),
          ariaLabel: IO("creatorMonetise:iconSearch"),
          onValueChange: QO,
          enterKeyHint: "search",
          passEscape: !0
        }), !gO && (0, eO.jsx)(CO.c, {
          className: "CreatorProductIconKind",
          options: PO,
          value: uO,
          onChange: kO,
          ariaLabel: IO("creatorMonetise:iconKindLabel")
        }), 0 === EO && (0, eO.jsx)("div", {
          className: "CreatorProductIconNote",
          children: IO("creatorMonetise:iconNone")
        }), (0, eO.jsx)(YO, {
          names: zO,
          assets: MO,
          picked: DO,
          onPick: HO
        }, gO ? `search:${LO}` : uO), zO.length < EO && (0, eO.jsx)("div", {
          className: "CreatorProductIconNote",
          children: IO(gO ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: zO.length,
            total: EO.toLocaleString()
          })
        })]
      })
    }
    var fO = MO(9545),
      NO = MO(7861),
      lO = MO(714),
      dO = MO(4151),
      qO = MO(5307),
      hO = MO(5342);

    function rO(OO) {
      let {
        code: DO
      } = OO;
      const {
        t: MO
      } = (0, SO.E)(), [HO, uO] = (0, hO.k)(), kO = (0, TO.useRef)(null), aO = MO(HO ? "general:copied" : "general:copy");
      return (0, eO.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, eO.jsx)("pre", {
          ref: kO,
          className: "CodeSnippetText",
          children: DO
        }), (0, eO.jsx)("button", {
          type: "button",
          className: pO()("CodeSnippetCopy", {
            CodeSnippetCopied: HO
          }),
          title: aO,
          "aria-label": aO,
          onClick: () => {
            (0, qO.l)(DO).then(uO, (OO => {
              console.error("Failed to copy a code snippet", OO), document.getSelection().selectAllChildren(kO.current)
            }))
          },
          children: (0, eO.jsx)(IO.b, {
            name: HO ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var cO = MO(9770);
    const JO = {
      product: {
        promptMethod: "api.promptProductPurchase",
        callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
        idParam: "productId"
      },
      membership: {
        promptMethod: "api.promptMembershipPurchase",
        callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
        idParam: "membershipId"
      }
    };

    function BO(OO, DO, MO) {
      const TO = JSON.stringify(DO),
        {
          promptMethod: SO,
          callback: HO,
          idParam: IO
        } = JO[OO];
      return [`// ${MO.prompt}`, `// ${SO}(playerId, ${TO})`, "", HO, `\tif (${IO} === ${TO}) {`, `\t\t// ${MO.grant}`, "\t}", "}"].join("\n")
    }

    function mO(OO) {
      let {
        kind: DO,
        sku: MO
      } = OO;
      const {
        t: TO
      } = (0, SO.E)();
      return (0, eO.jsxs)(eO.Fragment, {
        children: [(0, eO.jsx)(rO, {
          code: BO(DO, MO, {
            prompt: TO(`creatorMonetise:codePrompt_${DO}`),
            grant: TO(`creatorMonetise:codeGrant_${DO}`)
          })
        }), (0, eO.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: cO.e,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: OO => {
            (0, dO.g)(OO, `${lO.d}${cO.e}`)
          },
          children: [TO("creatorMonetise:codeExample"), (0, eO.jsx)(IO.b, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var FO = MO(9802),
      tO = MO(9796);

    function oO(OO) {
      let {
        kind: DO,
        product: MO,
        form: HO,
        assets: uO,
        skuFollowsName: kO,
        showCode: QO,
        problemOf: LO,
        update: gO,
        showProblem: EO,
        onSkuTyped: PO,
        onPickIcon: xO
      } = OO;
      const {
        t: XO
      } = (0, SO.E)(), pO = (0, TO.useRef)(null), wO = null === MO, CO = "membership" === DO && null != (null === MO || void 0 === MO ? void 0 : MO.live), KO = LO("icon");
      return (0, eO.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== MO && (0, eO.jsx)(FO.j, {
          product: MO
        }), (0, eO.jsxs)("div", {
          className: "CreatorProductEditorTop",
          children: [(0, eO.jsxs)(aO.X, {
            className: "CreatorProductEditorIcon",
            ariaLabel: XO("creatorMonetise:iconChange"),
            onClick: xO,
            children: [(0, eO.jsx)(UO.b, {
              name: HO.icon,
              assets: uO
            }), (0, eO.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, eO.jsx)(IO.b, {
                name: "pen"
              })
            })]
          }), (0, eO.jsx)(NO.f, {
            label: XO("creatorMonetise:nameLabel"),
            problem: LO("name"),
            children: (0, eO.jsx)(ZO.b, {
              className: "CreatorProductEditorInput",
              defaultValue: HO.name,
              maxLength: zO.k,
              placeholderText: XO(`creatorMonetise:namePlaceholder_${DO}`),
              onValueChange: OO => {
                if (!kO) return void gO({
                  name: OO
                });
                const DO = (0, fO.o)(OO);
                pO.current && (pO.current.value = DO), gO({
                  name: OO,
                  sku: DO
                })
              },
              onBlur: () => {
                EO("name")
              }
            })
          })]
        }), null !== KO && (0, eO.jsx)(NO.f, {
          problem: KO
        }), (0, eO.jsx)(NO.f, {
          label: XO(`creatorMonetise:descriptionLabel_${DO}`),
          caption: HO.description.length >= .75 * zO.d ? `${HO.description.length} / ${zO.d}` : void 0,
          problem: LO("description"),
          children: (0, eO.jsx)(ZO.b, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: HO.description,
            maxLength: zO.d,
            placeholderText: XO(`creatorMonetise:descriptionPlaceholder_${DO}`),
            onValueChange: OO => {
              gO({
                description: OO
              })
            },
            onBlur: () => {
              EO("description")
            }
          })
        }), (0, eO.jsx)(vO, {
          kind: DO,
          price: HO.price,
          locked: CO,
          problem: LO("price"),
          onChange: OO => {
            gO({
              price: OO
            })
          },
          onBlur: () => {
            EO("price")
          }
        }), (0, eO.jsxs)(NO.f, {
          label: XO("creatorMonetise:skuLabel"),
          caption: wO ? XO("creatorMonetise:skuHint") : void 0,
          problem: LO("sku"),
          children: [wO && (0, eO.jsx)(ZO.b, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: pO,
            defaultValue: HO.sku,
            maxLength: zO.o,
            placeholderText: "membership" === DO ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: OO => {
              PO(), gO({
                sku: OO
              })
            },
            onBlur: () => {
              EO("sku")
            }
          }), !wO && (0, eO.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: HO.sku
          })]
        }), QO && (0, eO.jsx)(NO.f, {
          label: XO("creatorMonetise:codeLabel"),
          children: (0, eO.jsx)(mO, {
            kind: DO,
            sku: HO.sku
          })
        })]
      })
    }

    function vO(OO) {
      let {
        kind: DO,
        price: MO,
        locked: TO,
        problem: HO,
        onChange: IO,
        onBlur: uO
      } = OO;
      const {
        t: kO
      } = (0, SO.E)();
      return (0, eO.jsx)(NO.f, {
        label: kO(`creatorMonetise:priceLabel_${DO}`),
        caption: kO(TO ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${DO}`, fO.e),
        problem: HO,
        children: (0, eO.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, eO.jsx)(tO.b, {
            kind: DO
          }), TO && (0, eO.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: MO
          }), !TO && (0, eO.jsx)(ZO.b, {
            className: "CreatorProductEditorInput",
            defaultValue: MO,
            inputMode: "numeric",
            maxLength: zO.n[DO].max.toLocaleString("en").length + 1,
            ariaLabel: kO(`creatorMonetise:priceLabel_${DO}`),
            onValueChange: IO,
            onBlur: uO
          })]
        })
      })
    }
    var VO = MO(9779),
      bO = MO(9533);

    function GO(OO) {
      let {
        kind: DO,
        game: MO,
        product: HO,
        assets: IO,
        onSaved: uO,
        close: kO
      } = OO;
      const {
        t: aO
      } = (0, SO.E)(), {
        userContext: QO
      } = (0, xO.d)(), LO = null === HO, [gO, zO] = (0, TO.useState)((() => null === HO ? (0, fO.z)(DO) : (0, fO.c)(HO))), [EO, XO] = (0, TO.useState)(new Set), [pO, wO] = (0, TO.useState)(!1), [CO, ZO] = (0, TO.useState)(!1), [KO, UO] = (0, TO.useState)(!1), [sO, AO] = (0, TO.useState)(!1), [RO, jO] = (0, TO.useState)(null), yO = (0, fO.g)(DO, gO, LO ? MO.products : null), iO = Object.keys(yO).length > 0, YO = (0, fO.w)(HO, gO), NO = OO => {
        jO(null), zO((DO => ({
          ...DO,
          ...OO
        })))
      }, lO = OO => {
        uO(OO), kO()
      }, dO = OO => {
        AO(!0), jO(null), OO.then((OO => {
          let {
            product: DO,
            problemKey: MO
          } = OO;
          null !== MO || null === DO ? (null !== DO && uO(DO), UO(!1), jO({
            field: null,
            key: null !== MO && void 0 !== MO ? MO : "creatorMonetise:saveFailed"
          }), AO(!1)) : lO(DO)
        }))
      }, qO = null !== RO && null === RO.field && (0, eO.jsx)("div", {
        className: "CreatorProductEditorAnswer",
        children: aO(RO.key, fO.e)
      }), hO = (0, eO.jsxs)(eO.Fragment, {
        children: [qO, null !== HO && !CO && (0, eO.jsx)(VO.d, {
          product: HO,
          disabled: sO,
          asDeveloper: !1,
          askStop: () => {
            jO(null), UO(!0)
          },
          act: dO
        })]
      }), rO = `creatorMonetise:${LO?"add":"edit"}Title_${DO}`;
      return KO && null !== HO ? (0, eO.jsx)(VO.h, {
        product: HO,
        saving: sO,
        answer: qO,
        act: dO,
        onKeep: () => {
          UO(!1)
        }
      }) : (0, eO.jsxs)(PO.g, {
        close: kO,
        className: "CreatorProductEditor",
        title: CO ? "creatorMonetise:iconTitle" : rO,
        padStartsOn: "content",
        confirm: CO ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: YO || sO,
          loading: sO,
          onClick: () => {
            iO ? XO(new Set(Object.keys(yO))) : (AO(!0), jO(null), (0, bO.k)(QO, {
              schematicId: MO.schematicId,
              sku: gO.sku,
              kind: DO,
              listing: (0, fO.h)(gO),
              ...null === HO ? {} : {
                expectedVersion: HO.version
              }
            }).then((OO => {
              if ("saved" !== OO.outcome) {
                if ("conflict" === OO.outcome && null !== OO.product) {
                  if (OO.product.kind === DO && (0, fO.w)(OO.product, gO)) return void lO(OO.product);
                  uO(OO.product)
                }
                jO((0, fO.s)(OO, LO)), AO(!1)
              } else lO(OO.product)
            })).catch((OO => {
              console.error("Failed to save a creator product", OO), jO({
                field: null,
                key: "creatorMonetise:saveFailed"
              }), AO(!1)
            })))
          }
        },
        cancel: CO ? {
          text: "general:back",
          onClick: () => {
            ZO(!1)
          }
        } : {
          text: "general:cancel",
          onClick: kO
        },
        footer: hO,
        children: [CO && (0, eO.jsx)(WO, {
          picked: gO.icon,
          assets: IO,
          onPick: OO => {
            NO({
              icon: OO
            }), ZO(!1)
          }
        }), !CO && (0, eO.jsx)(oO, {
          kind: DO,
          product: HO,
          form: gO,
          assets: IO,
          skuFollowsName: LO && !pO,
          showCode: void 0 === yO.sku,
          problemOf: OO => {
            if ((null === RO || void 0 === RO ? void 0 : RO.field) === OO) return aO(RO.key, fO.e);
            const DO = EO.has(OO) ? yO[OO] : void 0;
            return void 0 === DO ? null : aO(DO, fO.e)
          },
          update: NO,
          showProblem: OO => {
            XO((DO => new Set([...DO, OO])))
          },
          onSkuTyped: () => {
            wO(!0)
          },
          onPickIcon: () => {
            ZO(!0)
          }
        })]
      })
    }
    var nO = MO(9810),
      OD = MO(9777);
    const DD = ["emptyStepAdd", "emptyStepReview", "emptyStepSell"];

    function MD(OO) {
      let {
        kind: DO,
        canEdit: MO,
        GK: TO
      } = OO;
      const {
        t: HO
      } = (0, SO.E)();
      return MO ? (0, eO.jsxs)(EO.b, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, eO.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: DD.map(((OO, MO) => (0, eO.jsxs)("li", {
            children: [(0, eO.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: MO + 1
            }), HO(`creatorMonetise:${OO}_${DO}`)]
          }, OO)))
        }), (0, eO.jsxs)(aO.m, {
          className: "CreatorProductEmptyAdd",
          onClick: TO,
          children: [(0, eO.jsx)(IO.b, {
            name: "plus"
          }), HO(`creatorMonetise:addFirst_${DO}`)]
        })]
      }) : (0, eO.jsx)("div", {
        className: "StudioMonetiseSectionNone",
        children: HO(`creatorMonetise:none_${DO}`)
      })
    }

    function TD(OO) {
      var DO;
      let {
        kind: MO,
        game: HO,
        assets: uO,
        canEdit: kO,
        isDeveloper: QO,
        onProduct: LO
      } = OO;
      const {
        t: gO
      } = (0, SO.E)(), [PO, xO] = (0, TO.useState)(void 0), XO = (0, TO.useMemo)((() => (0, nO.j)(HO.products.filter((OO => OO.kind === MO)))), [HO.products, MO]), pO = XO.filter((OO => "approved" === OO.status || "pendingReview" === OO.status)).length >= zO.h[MO], wO = (0, TO.useCallback)((OO => {
        xO(OO)
      }), []), CO = (0, TO.useCallback)((() => {
        xO(null)
      }), []), ZO = (0, TO.useCallback)((() => {
        xO(void 0)
      }), []), KO = void 0 === PO || null === PO ? null : null !== (DO = XO.find((OO => OO.sku === PO))) && void 0 !== DO ? DO : null;
      return (0, eO.jsxs)(EO.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection",
        children: [(0, eO.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, eO.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, eO.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, eO.jsx)(tO.b, {
                kind: MO
              }), gO(`creatorMonetise:${MO}sTitle`)]
            }), 0 === XO.length && (0, eO.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: gO(`creatorMonetise:${MO}sBody`)
            })]
          }), kO && XO.length > 0 && (0, eO.jsxs)(aO.f, {
            className: "CreatorProductListAdd",
            disabled: pO,
            onClick: CO,
            children: [(0, eO.jsx)(IO.b, {
              name: "plus"
            }), gO(`creatorMonetise:add_${MO}`)]
          })]
        }), kO && pO && (0, eO.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: gO(`creatorMonetise:full_${MO}`, {
            count: zO.h[MO]
          })
        }), 0 === XO.length && (0, eO.jsx)(MD, {
          kind: MO,
          canEdit: kO,
          GK: CO
        }), XO.length > 0 && (0, eO.jsx)("ul", {
          className: "CreatorProductRows",
          children: XO.map((OO => (0, eO.jsx)(OD.e, {
            product: OO,
            assets: uO,
            isDeveloper: QO,
            onEdit: kO ? wO : void 0,
            onProduct: LO
          }, OO.sku)))
        }), void 0 !== PO && (null === PO || null !== KO) && (0, eO.jsx)(GO, {
          kind: MO,
          game: HO,
          product: KO,
          assets: uO,
          onSaved: LO,
          close: ZO
        })]
      })
    }
    var SD = MO(4203),
      HD = MO(9398);
    const ID = [{
      id: "gemsAvailable",
      icon: (0, eO.jsx)(SD.k, {}),
      lead: !0
    }, {
      id: "members",
      icon: (0, eO.jsx)(IO.b, {
        name: "user-group"
      })
    }, {
      id: "coresDelegated",
      icon: (0, eO.jsx)(SD.f, {})
    }];

    function uD(OO) {
      let {
        schematicId: DO,
        hasApproved: MO
      } = OO;
      const {
        t: TO
      } = (0, SO.E)(), {
        userContext: HO,
        isUserContextUpdating: uO
      } = (0, xO.d)(), kO = (0, HD.f)((async () => {
        const OO = await (0, bO.d)(HO, DO);
        if ("ok" !== OO.outcome) throw new Error(`Creator sales summary answered ${OO.outcome}`);
        return OO.summary
      }), [HO, DO], !uO, "Failed to load creator sales"), aO = "loaded" === kO.status && Object.values(kO.data).some((OO => OO > 0));
      return MO || aO || "error" === kO.status ? (0, eO.jsxs)(EO.b, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, eO.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, eO.jsx)(IO.b, {
            name: "coins"
          }), TO("creatorMonetise:salesTitle")]
        }), (0, eO.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: ID.map((OO => {
            let {
              id: DO,
              icon: MO,
              lead: SO
            } = OO;
            return (0, eO.jsxs)(EO.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: pO()("StudioMonetiseSalesStat", {
                StudioMonetiseSalesStatLead: SO
              }),
              children: [(0, eO.jsxs)("span", {
                className: "StudioMonetiseSalesStatLabel",
                children: [MO, TO(`creatorMonetise:sales_${DO}`)]
              }), (0, eO.jsx)("span", {
                className: "StudioMonetiseSalesStatValue",
                children: "loaded" === kO.status ? kO.data[DO].toLocaleString() : "\u2026"
              }), SO && "loaded" === kO.status && kO.data.gemsPending > 0 && (0, eO.jsx)("span", {
                className: "StudioMonetiseSalesStatMore",
                children: TO("creatorMonetise:salesPending", {
                  amount: kO.data.gemsPending.toLocaleString()
                })
              })]
            }, DO)
          }))
        }), "error" === kO.status && (0, eO.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: TO("creatorMonetise:salesFailed")
        })]
      }) : null
    }
    const kD = [];

    function aD() {
      const {
        t: OO
      } = (0, SO.E)();
      return (0, eO.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, eO.jsx)("p", {
          children: OO("creatorMonetise:enableLine")
        }), (0, eO.jsxs)(aO.m, {
          to: QO.v.monetise,
          children: [(0, eO.jsx)(IO.b, {
            name: "sparkle"
          }), OO("creatorMonetise:enableButton")]
        })]
      })
    }

    function QD(OO) {
      let {
        schematicId: DO,
        gameName: MO,
        published: kO,
        isOwner: aO,
        isDeveloper: QO
      } = OO;
      const {
        t: LO
      } = (0, SO.E)(), {
        state: gO,
        onProduct: zO
      } = (0, bO.n)(DO), EO = (0, HO.b)(), PO = "loaded" === gO.status ? gO.data.products : kD, xO = (0, TO.useMemo)((() => ({
        schematicId: DO,
        name: MO,
        published: kO,
        products: PO
      })), [DO, MO, kO, PO]);
      if ("loading" === gO.status) return (0, eO.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, eO.jsx)(uO.c, {})
      });
      if ("error" === gO.status) return (0, eO.jsx)("div", {
        className: "StudioPageMessage",
        children: LO("creatorMonetise:productsFailed")
      });
      const XO = PO.some((OO => "approved" === OO.status)),
        pO = QO && !aO && PO.some((OO => (0, nO.i)(OO, !0)));
      return (0, eO.jsxs)(eO.Fragment, {
        children: [pO && (0, eO.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: LO("creatorMonetise:devOnly")
        }), XO && !kO && (0, eO.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, eO.jsx)(IO.b, {
            name: "lock"
          }), LO("creatorMonetise:gameUnpublished")]
        }), (0, eO.jsx)(uD, {
          schematicId: DO,
          hasApproved: XO
        }), (0, eO.jsx)(TD, {
          kind: "product",
          game: xO,
          assets: EO,
          canEdit: aO,
          isDeveloper: QO,
          onProduct: zO
        }), (0, eO.jsx)(TD, {
          kind: "membership",
          game: xO,
          assets: EO,
          canEdit: aO,
          isDeveloper: QO,
          onProduct: zO
        }), QO && !aO && (0, eO.jsx)(LD, {
          ownerDbId: gO.data.ownerDbId
        })]
      })
    }

    function LD(OO) {
      let {
        ownerDbId: DO
      } = OO;
      const {
        t: MO
      } = (0, SO.E)();
      return (0, eO.jsxs)(kO.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, cO.b)(DO),
        children: [MO("creatorMonetise:creatorDashboard"), (0, eO.jsx)(IO.b, {
          name: "arrow-right"
        })]
      })
    }

    function gD(OO) {
      let {
        isDeveloper: DO,
        ...MO
      } = OO;
      const {
        t: TO
      } = (0, SO.E)(), HO = (0, gO.l)();
      if ("loading" === HO.kind) return (0, eO.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, eO.jsx)(uO.c, {})
      });
      if ("error" === HO.kind) return (0, eO.jsx)("div", {
        className: "StudioPageMessage",
        children: TO("creatorMonetise:failedToLoad")
      });
      const {
        tab: IO
      } = HO.status;
      return (0, eO.jsxs)(eO.Fragment, {
        children: ["monetiseManage" === IO && (0, eO.jsx)(QD, {
          ...MO,
          isOwner: !0,
          isDeveloper: DO
        }), "monetiseRevoked" === IO && (0, eO.jsx)(LO.b, {
          status: HO.status
        }), "monetiseOnboarding" === IO && (0, eO.jsx)(aD, {}), null === IO && (0, eO.jsx)("div", {
          className: "StudioPageMessage",
          children: TO("creatorMonetise:notOpenYet")
        })]
      })
    }

    function zD(OO) {
      let {
        isOwner: DO,
        isDeveloper: MO,
        ...TO
      } = OO;
      return (0, eO.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [DO && (0, eO.jsx)(gD, {
          ...TO,
          isDeveloper: MO
        }), !DO && (0, eO.jsx)(QD, {
          ...TO,
          isOwner: !1,
          isDeveloper: MO
        })]
      })
    }
  },
  13092: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(2136);

    function HO() {
      const [OO, DO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        let OO = !0;
        return (0, SO.d)().then((() => {
          OO && DO(!0)
        })), () => {
          OO = !1
        }
      }), []), OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);