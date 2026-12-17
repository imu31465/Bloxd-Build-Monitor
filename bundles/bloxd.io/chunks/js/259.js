export const id = 259;
export const ids = [259];
export const modules = {
  44066: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => lj
    });
    eU(8101), eU(9894), eU(9872);
    var nU = eU(70),
      FU = eU(1527),
      OU = eU(7990),
      pU = eU(1899),
      KU = eU(1985),
      TU = eU(2037),
      wU = eU(1979),
      qU = eU(2069),
      uU = eU(9891),
      AU = eU(8093),
      lU = eU(9913),
      JU = eU(1621),
      WU = eU(1858),
      aU = eU(1468),
      zU = eU(1406),
      fU = eU.n(zU),
      tU = eU(9923),
      HU = eU(5158),
      DU = eU(2351),
      RU = eU(13385),
      LU = eU(10164),
      SU = eU(9931);
    const cU = 120;

    function NU(UU) {
      return UU.replace(/-/g, " ")
    }

    function XU(UU, jU) {
      const eU = [
        [],
        [],
        []
      ];
      for (const nU of UU) {
        const UU = NU(nU.toLowerCase()),
          FU = UU.indexOf(jU); - 1 !== FU && eU[UU === jU ? 0 : 0 === FU || " " === UU[FU - 1] ? 1 : 2].push(nU)
      }
      return eU
    }
    var oU = eU(1435);
    const EU = 40,
      BU = (0, nU.memo)((function(UU) {
        let {
          name: jU,
          assets: eU,
          picked: nU,
          onPick: FU
        } = UU;
        const OU = (0, tU.j)(jU) ? NU(jU) : jU;
        return (0, oU.jsx)("button", {
          type: "button",
          className: fU()("CreatorProductIconTile", {
            CreatorProductIconTilePicked: nU
          }),
          title: OU,
          "aria-label": OU,
          "aria-pressed": nU,
          onClick: () => {
            FU(jU)
          },
          children: (0, oU.jsx)(LU.b, {
            name: jU,
            assets: eU
          })
        })
      }));

    function ZU(UU) {
      let {
        names: jU,
        assets: eU,
        picked: nU,
        onPick: FU
      } = UU;
      const OU = (0, RU.c)();
      return (0, oU.jsx)("div", {
        className: "CreatorProductIconGrid",
        children: (OU ? jU : jU.slice(0, EU)).map((UU => (0, oU.jsx)(BU, {
          name: UU,
          assets: eU,
          picked: UU === nU,
          onPick: FU
        }, UU)))
      })
    }

    function rU(UU) {
      let {
        picked: jU,
        assets: eU,
        onPick: OU
      } = UU;
      const {
        t: pU
      } = (0, FU.P)(), [KU, TU] = (0, nU.useState)((() => (0, tU.j)(jU) ? "symbols" : "items")), [wU, qU] = (0, nU.useState)(""), uU = function(UU) {
        return NU(UU.toLowerCase()).replace(/\s+/g, " ").trim()
      }(wU), AU = "" !== uU, {
        shown: lU,
        total: JU
      } = (0, nU.useMemo)((() => function(UU, jU) {
        if ("" === jU) {
          const jU = "items" === UU ? (0, tU.d)() : SU.e;
          return {
            shown: "items" === UU ? jU.slice(0, cU) : jU,
            total: jU.length
          }
        }
        const eU = XU((0, tU.d)(), jU),
          nU = XU(SU.e, jU),
          FU = [];
        let OU = cU;
        for (let pU = 0; pU < eU.length; pU++) {
          const UU = eU[pU].slice(0, OU);
          OU -= UU.length, FU.push(...nU[pU], ...UU)
        }
        return {
          shown: FU,
          total: eU.flat().length + nU.flat().length
        }
      }(KU, uU)), [KU, uU]), WU = (0, nU.useMemo)((() => [{
        value: "items",
        label: pU("creatorMonetise:iconKind_items")
      }, {
        value: "symbols",
        label: pU("creatorMonetise:iconKind_symbols")
      }]), [pU]);
      return (0, oU.jsxs)("div", {
        className: "CreatorProductIconPicker",
        children: [(0, oU.jsx)(DU.c, {
          className: "CreatorProductIconSearch",
          placeholderText: pU("creatorMonetise:iconSearch"),
          ariaLabel: pU("creatorMonetise:iconSearch"),
          onValueChange: qU,
          enterKeyHint: "search",
          passEscape: !0
        }), !AU && (0, oU.jsx)(HU.b, {
          className: "CreatorProductIconKind",
          options: WU,
          value: KU,
          onChange: TU,
          ariaLabel: pU("creatorMonetise:iconKindLabel")
        }), 0 === JU && (0, oU.jsx)("div", {
          className: "CreatorProductIconNote",
          children: pU("creatorMonetise:iconNone")
        }), (0, oU.jsx)(ZU, {
          names: lU,
          assets: eU,
          picked: jU,
          onPick: OU
        }, AU ? `search:${uU}` : KU), lU.length < JU && (0, oU.jsx)("div", {
          className: "CreatorProductIconNote",
          children: pU(AU ? "creatorMonetise:iconMoreSearching" : "creatorMonetise:iconMore", {
            shown: lU.length,
            total: JU.toLocaleString()
          })
        })]
      })
    }
    var YU = eU(9919),
      IU = eU(8134),
      GU = eU(817),
      hU = eU(4257),
      VU = eU(5479),
      yU = eU(5520);

    function iU(UU) {
      let {
        code: jU
      } = UU;
      const {
        t: eU
      } = (0, FU.P)(), [OU, KU] = (0, yU.h)(), TU = (0, nU.useRef)(null), wU = eU(OU ? "general:copied" : "general:copy");
      return (0, oU.jsxs)("div", {
        className: "CodeSnippet",
        children: [(0, oU.jsx)("pre", {
          ref: TU,
          className: "CodeSnippetText",
          children: jU
        }), (0, oU.jsx)("button", {
          type: "button",
          className: fU()("CodeSnippetCopy", {
            CodeSnippetCopied: OU
          }),
          title: wU,
          "aria-label": wU,
          onClick: () => {
            (0, VU.i)(jU).then(KU, (UU => {
              console.error("Failed to copy a code snippet", UU), document.getSelection().selectAllChildren(TU.current)
            }))
          },
          children: (0, oU.jsx)(pU.c, {
            name: OU ? "check" : "file-clipboard"
          })
        })]
      })
    }
    var gU = eU(10146);
    const QU = {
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

    function CU(UU, jU, eU) {
      const nU = JSON.stringify(jU),
        {
          promptMethod: FU,
          callback: OU,
          idParam: pU
        } = QU[UU];
      return [`// ${eU.prompt}`, `// ${FU}(playerId, ${nU})`, "", OU, `\tif (${pU} === ${nU}) {`, `\t\t// ${eU.grant}`, "\t}", "}"].join("\n")
    }

    function mU(UU) {
      let {
        kind: jU,
        sku: eU
      } = UU;
      const {
        t: nU
      } = (0, FU.P)();
      return (0, oU.jsxs)(oU.Fragment, {
        children: [(0, oU.jsx)(iU, {
          code: CU(jU, eU, {
            prompt: nU(`creatorMonetise:codePrompt_${jU}`),
            grant: nU(`creatorMonetise:codeGrant_${jU}`)
          })
        }), (0, oU.jsxs)("a", {
          className: "StudioMonetiseLink StudioMonetiseArrowLink",
          href: gU.i,
          target: "_blank",
          rel: "noopener noreferrer",
          onClick: UU => {
            (0, hU.c)(UU, `${GU.c}${gU.i}`)
          },
          children: [nU("creatorMonetise:codeExample"), (0, oU.jsx)(pU.c, {
            name: "arrow-up-right-from-square"
          })]
        })]
      })
    }
    var kU = eU(10175),
      sU = eU(10169);

    function bU(UU) {
      let {
        kind: jU,
        product: eU,
        form: OU,
        assets: KU,
        skuFollowsName: TU,
        showCode: qU,
        problemOf: uU,
        update: AU,
        showProblem: JU,
        onSkuTyped: WU,
        onPickIcon: aU
      } = UU;
      const {
        t: zU
      } = (0, FU.P)(), fU = (0, nU.useRef)(null), tU = null === eU, HU = "membership" === jU && null != (null === eU || void 0 === eU ? void 0 : eU.live), RU = uU("icon");
      return (0, oU.jsxs)("div", {
        className: "CreatorProductEditorForm",
        children: [null !== eU && (0, oU.jsx)(kU.j, {
          product: eU
        }), (0, oU.jsxs)("div", {
          className: "CreatorProductEditorTop",
          children: [(0, oU.jsxs)(wU.Z, {
            className: "CreatorProductEditorIcon",
            ariaLabel: zU("creatorMonetise:iconChange"),
            onClick: aU,
            children: [(0, oU.jsx)(LU.b, {
              name: OU.icon,
              assets: KU
            }), (0, oU.jsx)("span", {
              className: "CreatorProductEditorIconLabel",
              children: (0, oU.jsx)(pU.c, {
                name: "pen"
              })
            })]
          }), (0, oU.jsx)(IU.g, {
            label: zU("creatorMonetise:nameLabel"),
            problem: uU("name"),
            children: (0, oU.jsx)(DU.c, {
              className: "CreatorProductEditorInput",
              defaultValue: OU.name,
              maxLength: lU.o,
              placeholderText: zU(`creatorMonetise:namePlaceholder_${jU}`),
              onValueChange: UU => {
                if (!TU) return void AU({
                  name: UU
                });
                const jU = (0, YU.q)(UU);
                fU.current && (fU.current.value = jU), AU({
                  name: UU,
                  sku: jU
                })
              },
              onBlur: () => {
                JU("name")
              }
            })
          })]
        }), null !== RU && (0, oU.jsx)(IU.g, {
          problem: RU
        }), (0, oU.jsx)(IU.g, {
          label: zU(`creatorMonetise:descriptionLabel_${jU}`),
          caption: OU.description.length >= .75 * lU.e ? `${OU.description.length} / ${lU.e}` : void 0,
          problem: uU("description"),
          children: (0, oU.jsx)(DU.c, {
            className: "CreatorProductEditorInput CreatorProductEditorDescription",
            useTextarea: !0,
            defaultValue: OU.description,
            maxLength: lU.e,
            placeholderText: zU(`creatorMonetise:descriptionPlaceholder_${jU}`),
            onValueChange: UU => {
              AU({
                description: UU
              })
            },
            onBlur: () => {
              JU("description")
            }
          })
        }), (0, oU.jsx)(MU, {
          kind: jU,
          price: OU.price,
          locked: HU,
          problem: uU("price"),
          onChange: UU => {
            AU({
              price: UU
            })
          },
          onBlur: () => {
            JU("price")
          }
        }), (0, oU.jsxs)(IU.g, {
          label: zU("creatorMonetise:skuLabel"),
          caption: tU ? zU("creatorMonetise:skuHint") : void 0,
          problem: uU("sku"),
          children: [tU && (0, oU.jsx)(DU.c, {
            className: "CreatorProductEditorInput CreatorProductEditorSku",
            domRef: fU,
            defaultValue: OU.sku,
            maxLength: lU.q,
            placeholderText: "membership" === jU ? "vip" : "speed_boost",
            autoCapitalize: "none",
            autoCorrect: "off",
            onValueChange: UU => {
              WU(), AU({
                sku: UU
              })
            },
            onBlur: () => {
              JU("sku")
            }
          }), !tU && (0, oU.jsx)("div", {
            className: "CreatorProductEditorSkuText",
            children: OU.sku
          })]
        }), qU && (0, oU.jsx)(IU.g, {
          label: zU("creatorMonetise:codeLabel"),
          children: (0, oU.jsx)(mU, {
            kind: jU,
            sku: OU.sku
          })
        })]
      })
    }

    function MU(UU) {
      let {
        kind: jU,
        price: eU,
        locked: nU,
        problem: OU,
        onChange: pU,
        onBlur: KU
      } = UU;
      const {
        t: TU
      } = (0, FU.P)();
      return (0, oU.jsx)(IU.g, {
        label: TU(`creatorMonetise:priceLabel_${jU}`),
        caption: TU(nU ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${jU}`, YU.h),
        problem: OU,
        children: (0, oU.jsxs)("div", {
          className: "CreatorProductEditorPrice",
          children: [(0, oU.jsx)(sU.b, {
            kind: jU
          }), nU && (0, oU.jsx)("div", {
            className: "CreatorProductEditorPriceLocked",
            children: eU
          }), !nU && (0, oU.jsx)(DU.c, {
            className: "CreatorProductEditorInput",
            defaultValue: eU,
            inputMode: "numeric",
            maxLength: lU.p[jU].max.toLocaleString("en").length + 1,
            ariaLabel: TU(`creatorMonetise:priceLabel_${jU}`),
            onValueChange: pU,
            onBlur: KU
          })]
        })
      })
    }
    var xU = eU(10151),
      vU = eU(9899);

    function PU(UU) {
      let {
        kind: jU,
        game: eU,
        product: OU,
        assets: pU,
        onSaved: KU,
        close: TU
      } = UU;
      const {
        t: wU
      } = (0, FU.P)(), {
        userContext: qU
      } = (0, aU.b)(), uU = null === OU, [AU, lU] = (0, nU.useState)((() => null === OU ? (0, YU.B)(jU) : (0, YU.e)(OU))), [JU, zU] = (0, nU.useState)(new Set), [fU, tU] = (0, nU.useState)(!1), [HU, DU] = (0, nU.useState)(!1), [RU, LU] = (0, nU.useState)(!1), [SU, cU] = (0, nU.useState)(!1), [NU, XU] = (0, nU.useState)(null), EU = (0, YU.j)(jU, AU, uU ? eU.products : null), BU = Object.keys(EU).length > 0, ZU = (0, YU.x)(OU, AU), IU = UU => {
        XU(null), lU((jU => ({
          ...jU,
          ...UU
        })))
      }, GU = UU => {
        KU(UU), TU()
      }, hU = UU => {
        cU(!0), XU(null), UU.then((UU => {
          let {
            product: jU,
            problemKey: eU
          } = UU;
          null !== eU || null === jU ? (null !== jU && KU(jU), LU(!1), XU({
            field: null,
            key: null !== eU && void 0 !== eU ? eU : "creatorMonetise:saveFailed"
          }), cU(!1)) : GU(jU)
        }))
      }, VU = null !== NU && null === NU.field && (0, oU.jsx)("div", {
        className: "CreatorProductEditorAnswer",
        children: wU(NU.key, YU.h)
      }), yU = (0, oU.jsxs)(oU.Fragment, {
        children: [VU, null !== OU && !HU && (0, oU.jsx)(xU.d, {
          product: OU,
          disabled: SU,
          asDeveloper: !1,
          askStop: () => {
            XU(null), LU(!0)
          },
          act: hU
        })]
      }), iU = `creatorMonetise:${uU?"add":"edit"}Title_${jU}`;
      return RU && null !== OU ? (0, oU.jsx)(xU.h, {
        product: OU,
        saving: SU,
        answer: VU,
        act: hU,
        onKeep: () => {
          LU(!1)
        }
      }) : (0, oU.jsxs)(WU.j, {
        close: TU,
        className: "CreatorProductEditor",
        title: HU ? "creatorMonetise:iconTitle" : iU,
        padStartsOn: "content",
        confirm: HU ? void 0 : {
          text: "creatorMonetise:sendForReview",
          disabled: ZU || SU,
          loading: SU,
          onClick: () => {
            BU ? zU(new Set(Object.keys(EU))) : (cU(!0), XU(null), (0, vU.n)(qU, {
              schematicId: eU.schematicId,
              sku: AU.sku,
              kind: jU,
              listing: (0, YU.n)(AU),
              ...null === OU ? {} : {
                expectedVersion: OU.version
              }
            }).then((UU => {
              if ("saved" !== UU.outcome) {
                if ("conflict" === UU.outcome && null !== UU.product) {
                  if (UU.product.kind === jU && (0, YU.x)(UU.product, AU)) return void GU(UU.product);
                  KU(UU.product)
                }
                XU((0, YU.t)(UU, uU)), cU(!1)
              } else GU(UU.product)
            })).catch((UU => {
              console.error("Failed to save a creator product", UU), XU({
                field: null,
                key: "creatorMonetise:saveFailed"
              }), cU(!1)
            })))
          }
        },
        cancel: HU ? {
          text: "general:back",
          onClick: () => {
            DU(!1)
          }
        } : {
          text: "general:cancel",
          onClick: TU
        },
        footer: yU,
        children: [HU && (0, oU.jsx)(rU, {
          picked: AU.icon,
          assets: pU,
          onPick: UU => {
            IU({
              icon: UU
            }), DU(!1)
          }
        }), !HU && (0, oU.jsx)(bU, {
          kind: jU,
          product: OU,
          form: AU,
          assets: pU,
          skuFollowsName: uU && !fU,
          showCode: void 0 === EU.sku,
          problemOf: UU => {
            if ((null === NU || void 0 === NU ? void 0 : NU.field) === UU) return wU(NU.key, YU.h);
            const jU = JU.has(UU) ? EU[UU] : void 0;
            return void 0 === jU ? null : wU(jU, YU.h)
          },
          update: IU,
          showProblem: UU => {
            zU((jU => new Set([...jU, UU])))
          },
          onSkuTyped: () => {
            tU(!0)
          },
          onPickIcon: () => {
            DU(!0)
          }
        })]
      })
    }
    var dU = eU(10177),
      Uj = eU(10149);
    const jj = ["emptyStepAdd", "emptyStepReview", "emptyStepSell"];

    function ej(UU) {
      let {
        kind: jU,
        canEdit: eU,
        dN: nU
      } = UU;
      const {
        t: OU
      } = (0, FU.P)();
      return eU ? (0, oU.jsxs)(JU.c, {
        level: 2,
        surface: "card",
        className: "CreatorProductEmpty",
        children: [(0, oU.jsx)("ol", {
          className: "CreatorProductEmptySteps",
          children: jj.map(((UU, eU) => (0, oU.jsxs)("li", {
            children: [(0, oU.jsx)("span", {
              className: "CreatorProductEmptyStepNumber",
              children: eU + 1
            }), OU(`creatorMonetise:${UU}_${jU}`)]
          }, UU)))
        }), (0, oU.jsxs)(wU.o, {
          className: "CreatorProductEmptyAdd",
          onClick: nU,
          children: [(0, oU.jsx)(pU.c, {
            name: "plus"
          }), OU(`creatorMonetise:addFirst_${jU}`)]
        })]
      }) : (0, oU.jsx)("div", {
        className: "StudioMonetiseSectionNone",
        children: OU(`creatorMonetise:none_${jU}`)
      })
    }

    function nj(UU) {
      var jU;
      let {
        kind: eU,
        game: OU,
        assets: KU,
        canEdit: TU,
        isDeveloper: qU,
        onProduct: uU
      } = UU;
      const {
        t: AU
      } = (0, FU.P)(), [WU, aU] = (0, nU.useState)(void 0), zU = (0, nU.useMemo)((() => (0, dU.j)(OU.products.filter((UU => UU.kind === eU)))), [OU.products, eU]), fU = zU.filter((UU => "approved" === UU.status || "pendingReview" === UU.status)).length >= lU.k[eU], tU = (0, nU.useCallback)((UU => {
        aU(UU)
      }), []), HU = (0, nU.useCallback)((() => {
        aU(null)
      }), []), DU = (0, nU.useCallback)((() => {
        aU(void 0)
      }), []), RU = void 0 === WU || null === WU ? null : null !== (jU = zU.find((UU => UU.sku === WU))) && void 0 !== jU ? jU : null;
      return (0, oU.jsxs)(JU.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection",
        children: [(0, oU.jsxs)("div", {
          className: "CreatorProductListHead",
          children: [(0, oU.jsxs)("div", {
            className: "CreatorProductListTitle",
            children: [(0, oU.jsxs)("h2", {
              className: "StudioMonetiseSectionTitle",
              children: [(0, oU.jsx)(sU.b, {
                kind: eU
              }), AU(`creatorMonetise:${eU}sTitle`)]
            }), 0 === zU.length && (0, oU.jsx)("p", {
              className: "StudioMonetiseSectionIntro",
              children: AU(`creatorMonetise:${eU}sBody`)
            })]
          }), TU && zU.length > 0 && (0, oU.jsxs)(wU.f, {
            className: "CreatorProductListAdd",
            disabled: fU,
            onClick: HU,
            children: [(0, oU.jsx)(pU.c, {
              name: "plus"
            }), AU(`creatorMonetise:add_${eU}`)]
          })]
        }), TU && fU && (0, oU.jsx)("div", {
          className: "StudioMonetiseSectionNone",
          children: AU(`creatorMonetise:full_${eU}`, {
            count: lU.k[eU]
          })
        }), 0 === zU.length && (0, oU.jsx)(ej, {
          kind: eU,
          canEdit: TU,
          dN: HU
        }), zU.length > 0 && (0, oU.jsx)("ul", {
          className: "CreatorProductRows",
          children: zU.map((UU => (0, oU.jsx)(Uj.e, {
            product: UU,
            assets: KU,
            isDeveloper: qU,
            onEdit: TU ? tU : void 0,
            onProduct: uU
          }, UU.sku)))
        }), void 0 !== WU && (null === WU || null !== RU) && (0, oU.jsx)(PU, {
          kind: eU,
          game: OU,
          product: RU,
          assets: KU,
          onSaved: uU,
          close: DU
        })]
      })
    }
    var Fj = eU(4297),
      Oj = eU(9728);
    const pj = [{
      id: "gemsAvailable",
      icon: (0, oU.jsx)(Fj.h, {}),
      lead: !0
    }, {
      id: "members",
      icon: (0, oU.jsx)(pU.c, {
        name: "user-group"
      })
    }, {
      id: "coresDelegated",
      icon: (0, oU.jsx)(Fj.d, {})
    }];

    function Kj(UU) {
      let {
        schematicId: jU,
        hasApproved: eU
      } = UU;
      const {
        t: nU
      } = (0, FU.P)(), {
        userContext: OU,
        isUserContextUpdating: KU
      } = (0, aU.b)(), TU = (0, Oj.e)((async () => {
        const UU = await (0, vU.f)(OU, jU);
        if ("ok" !== UU.outcome) throw new Error(`Creator sales summary answered ${UU.outcome}`);
        return UU.summary
      }), [OU, jU], !KU, "Failed to load creator sales"), wU = "loaded" === TU.status && Object.values(TU.data).some((UU => UU > 0));
      return eU || wU || "error" === TU.status ? (0, oU.jsxs)(JU.c, {
        level: 2,
        surface: "panel",
        as: "section",
        className: "StudioMonetiseSection StudioMonetiseSales",
        children: [(0, oU.jsxs)("h2", {
          className: "StudioMonetiseSectionTitle",
          children: [(0, oU.jsx)(pU.c, {
            name: "coins"
          }), nU("creatorMonetise:salesTitle")]
        }), (0, oU.jsx)("ul", {
          className: "StudioMonetiseSalesStats",
          children: pj.map((UU => {
            let {
              id: jU,
              icon: eU,
              lead: FU
            } = UU;
            return (0, oU.jsxs)(JU.c, {
              level: 2,
              surface: "card",
              as: "li",
              className: fU()("StudioMonetiseSalesStat", {
                StudioMonetiseSalesStatLead: FU
              }),
              children: [(0, oU.jsxs)("span", {
                className: "StudioMonetiseSalesStatLabel",
                children: [eU, nU(`creatorMonetise:sales_${jU}`)]
              }), (0, oU.jsx)("span", {
                className: "StudioMonetiseSalesStatValue",
                children: "loaded" === TU.status ? TU.data[jU].toLocaleString() : "\u2026"
              }), FU && "loaded" === TU.status && TU.data.gemsPending > 0 && (0, oU.jsx)("span", {
                className: "StudioMonetiseSalesStatMore",
                children: nU("creatorMonetise:salesPending", {
                  amount: TU.data.gemsPending.toLocaleString()
                })
              })]
            }, jU)
          }))
        }), "error" === TU.status && (0, oU.jsx)("p", {
          className: "StudioMonetiseSalesNote",
          children: nU("creatorMonetise:salesFailed")
        })]
      }) : null
    }
    const Tj = [];

    function wj() {
      const {
        t: UU
      } = (0, FU.P)();
      return (0, oU.jsxs)("div", {
        className: "StudioGameMonetiseEnable",
        children: [(0, oU.jsx)("p", {
          children: UU("creatorMonetise:enableLine")
        }), (0, oU.jsxs)(wU.o, {
          to: qU.v.monetise,
          children: [(0, oU.jsx)(pU.c, {
            name: "sparkle"
          }), UU("creatorMonetise:enableButton")]
        })]
      })
    }

    function qj(UU) {
      let {
        schematicId: jU,
        gameName: eU,
        published: TU,
        isOwner: wU,
        isDeveloper: qU
      } = UU;
      const {
        t: uU
      } = (0, FU.P)(), {
        state: AU,
        onProduct: lU
      } = (0, vU.o)(jU), JU = (0, OU.d)(), WU = "loaded" === AU.status ? AU.data.products : Tj, aU = (0, nU.useMemo)((() => ({
        schematicId: jU,
        name: eU,
        published: TU,
        products: WU
      })), [jU, eU, TU, WU]);
      if ("loading" === AU.status) return (0, oU.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, oU.jsx)(KU.e, {})
      });
      if ("error" === AU.status) return (0, oU.jsx)("div", {
        className: "StudioPageMessage",
        children: uU("creatorMonetise:productsFailed")
      });
      const zU = WU.some((UU => "approved" === UU.status)),
        fU = qU && !wU && WU.some((UU => (0, dU.h)(UU, !0)));
      return (0, oU.jsxs)(oU.Fragment, {
        children: [fU && (0, oU.jsx)("div", {
          className: "StudioMonetiseDevNote SmallTextLight",
          children: uU("creatorMonetise:devOnly")
        }), zU && !TU && (0, oU.jsxs)("div", {
          className: "StudioMonetiseNotice",
          children: [(0, oU.jsx)(pU.c, {
            name: "lock"
          }), uU("creatorMonetise:gameUnpublished")]
        }), (0, oU.jsx)(Kj, {
          schematicId: jU,
          hasApproved: zU
        }), (0, oU.jsx)(nj, {
          kind: "product",
          game: aU,
          assets: JU,
          canEdit: wU,
          isDeveloper: qU,
          onProduct: lU
        }), (0, oU.jsx)(nj, {
          kind: "membership",
          game: aU,
          assets: JU,
          canEdit: wU,
          isDeveloper: qU,
          onProduct: lU
        }), qU && !wU && (0, oU.jsx)(uj, {
          ownerDbId: AU.data.ownerDbId
        })]
      })
    }

    function uj(UU) {
      let {
        ownerDbId: jU
      } = UU;
      const {
        t: eU
      } = (0, FU.P)();
      return (0, oU.jsxs)(TU.LinkPreserveSearch, {
        className: "StudioMonetiseLink StudioMonetiseArrowLink",
        to: (0, gU.d)(jU),
        children: [eU("creatorMonetise:creatorDashboard"), (0, oU.jsx)(pU.c, {
          name: "arrow-right"
        })]
      })
    }

    function Aj(UU) {
      let {
        isDeveloper: jU,
        ...eU
      } = UU;
      const {
        t: nU
      } = (0, FU.P)(), OU = (0, AU.h)();
      if ("loading" === OU.kind) return (0, oU.jsx)("div", {
        className: "StudioPageLoader",
        children: (0, oU.jsx)(KU.e, {})
      });
      if ("error" === OU.kind) return (0, oU.jsx)("div", {
        className: "StudioPageMessage",
        children: nU("creatorMonetise:failedToLoad")
      });
      const {
        tab: pU
      } = OU.status;
      return (0, oU.jsxs)(oU.Fragment, {
        children: ["monetiseManage" === pU && (0, oU.jsx)(qj, {
          ...eU,
          isOwner: !0,
          isDeveloper: jU
        }), "monetiseRevoked" === pU && (0, oU.jsx)(uU.c, {
          status: OU.status
        }), "monetiseOnboarding" === pU && (0, oU.jsx)(wj, {}), null === pU && (0, oU.jsx)("div", {
          className: "StudioPageMessage",
          children: nU("creatorMonetise:notOpenYet")
        })]
      })
    }

    function lj(UU) {
      let {
        isOwner: jU,
        isDeveloper: eU,
        ...nU
      } = UU;
      return (0, oU.jsxs)("div", {
        className: "StudioMonetise StudioGameMonetise",
        children: [jU && (0, oU.jsx)(Aj, {
          ...nU,
          isDeveloper: eU
        }), !jU && (0, oU.jsx)(qj, {
          ...nU,
          isOwner: !1,
          isDeveloper: eU
        })]
      })
    }
  },
  13385: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => OU
    });
    var nU = eU(70),
      FU = eU(2207);

    function OU() {
      const [UU, jU] = (0, nU.useState)(!1);
      return (0, nU.useLayoutEffect)((() => {
        let UU = !0;
        return (0, FU.h)().then((() => {
          UU && jU(!0)
        })), () => {
          UU = !1
        }
      }), []), UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);